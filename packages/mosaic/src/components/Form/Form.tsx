import React, { useLayoutEffect } from "react";
import { memo, useEffect, useId, useMemo, useRef, useCallback } from "react";

import type { MosaicCSSContainer } from "@root/types";
import type { AutofocusOptions, FormProps } from "./FormTypes";
import type { ButtonProps } from "../Button";
import type { Item, SideNavProps } from "../SideNav";

import {
	StyledFormContent,
	StyledForm,
	StyledContainerForm,
	StyledFormPrimary,
	StyledFormActions,
	StyledSideNav,
} from "./Form.styled";
import ButtonRow from "../ButtonRow/ButtonRow";
import Layout from "./Layout/Layout";
import Top from "./Top";
import Dialog from "@root/components/Dialog";
import Snackbar from "../Snackbar/Snackbar";
import { useWrappedToggle } from "@root/utils/toggle";
import { generateLayout } from "./Layout/layoutUtils";
import { FormContext } from "./FormContext";
import sanitizeFieldDefs from "./useForm/utils/sanitizeFieldDefs";
import getFieldPaths from "./useForm/utils/getFieldPaths";
import { useScrollSpy } from "@root/utils/hooks";
import { needsWrapperFocusForAnnouncement } from "@root/utils/dom/needsWrapperFocusForAnnouncement";

const topCollapseContainer: MosaicCSSContainer = {
	name: "FORM",
	minWidth: "sm",
};

const sidebarCollapseContainer: MosaicCSSContainer = {
	name: "FORM",
	minWidth: "xl",
};

// Form controls are tried before buttons so that, for example, a text editor's
// content area wins over its toolbar.
const focusableSelectors = [
	"input:not([type='hidden']):not([disabled]):not([tabindex='-1']), select:not([disabled]), textarea:not([disabled]), [contenteditable='true']",
	"button:not([disabled]):not([tabindex='-1']), a[href], [tabindex]:not([tabindex='-1'])",
];

interface FieldElements {
	fieldRef?: HTMLElement;
	inputRef?: HTMLElement;
}

function focusControl({ fieldRef, inputRef }: FieldElements) {
	if (inputRef) {
		inputRef.focus();

		if (inputRef.ownerDocument.activeElement === inputRef) {
			return;
		}
	}

	if (!fieldRef) {
		return;
	}

	for (const selector of focusableSelectors) {
		for (const element of Array.from(fieldRef.querySelectorAll<HTMLElement>(selector))) {
			element.focus();

			// Elements that can't take focus, like a `display: none` file input, are skipped.
			if (element.ownerDocument.activeElement === element) {
				return;
			}
		}
	}
}

function focusField(elements: FieldElements) {
	const { fieldRef } = elements;

	if (!fieldRef || !needsWrapperFocusForAnnouncement(fieldRef.ownerDocument.defaultView)) {
		focusControl(elements);
		return;
	}

	// Safari + VoiceOver reads only the value of a text field that already has
	// one when a script focuses it directly. Focusing the field's wrapper for a
	// frame first makes it also announce the label and invalid state. NVDA in
	// Chrome, Edge and Firefox already announces the control, and holding focus
	// on the wrapper there makes it read the whole field before the control, so
	// this only runs on WebKit.
	const previousFocus = fieldRef.ownerDocument.activeElement;
	fieldRef.tabIndex = -1;
	fieldRef.focus({ preventScroll: true });

	window.requestAnimationFrame(() => {
		focusControl(elements);

		const noControlTookFocus = fieldRef.ownerDocument.activeElement === fieldRef;
		fieldRef.removeAttribute("tabindex");

		if (noControlTookFocus && previousFocus instanceof HTMLElement) {
			previousFocus.focus({ preventScroll: true });
		}
	});
}

const Form = ({
	bottomActions,
	buttons,
	state,
	title,
	onBack,
	backLabel,
	fields: providedFields,
	sections,
	dialogOpen = false,
	description,
	handleDialogClose,
	scrollSpyThreshold = 0.15,
	fullHeight = true,
	spacing = "normal",
	onSubmit,
	methods,
	stable,
	autoFocus,
	bottomSlot = null,
	hideSectionNav,
}: FormProps) => {
	/**
	 * Scopes section-derived DOM ids (panel/heading) to this Form instance so
	 * two Forms on the same page with identical caller-supplied section ids
	 * don't emit duplicate DOM ids / ambiguous aria-controls.
	 */
	const formId = useId();
	const formContextValue = useMemo(() => ({ methods, state }), [methods, state]);
	const fields = useMemo(() => sanitizeFieldDefs(providedFields, sections), [providedFields, sections]);
	const layout = useMemo(() => {
		return generateLayout({ sections, fields });
	}, [sections, fields]);
	const { init, setSubmitWarning } = methods;
	const { errors, disabled } = state;
	const { moveToError } = stable;

	const formContainerRef = useRef<HTMLDivElement>(undefined);
	const formContentRef = useRef<HTMLDivElement>(undefined);

	const {
		registerRef,
		goToSection,
		activeSection,
	} = useScrollSpy({
		container: formContentRef,
		intersectionRatioThreshold: scrollSpyThreshold,
	});

	const onNav: SideNavProps["onNav"] = ({ item: { name } }) => {
		goToSection(name);
	};

	useEffect(() => {
		if (!moveToError || !Object.keys(errors).filter(Boolean).length) {
			return;
		}

		stable.moveToError = false;

		const firstErrorPath = getFieldPaths(stable.fields)
			.map(path => path.join("."))
			.find(path => stable.mounted[path] && errors[path]);

		if (!firstErrorPath) {
			return;
		}

		const mount = stable.mounted[firstErrorPath];

		if (!mount) {
			return;
		}

		mount.fieldRef?.scrollIntoView({
			behavior: "smooth",
		});

		window.requestAnimationFrame(() => {
			focusField(mount);
		});
	}, [errors, moveToError, stable, stable.fields, stable.mounted]);

	const doneAutoFocus = useRef(false);

	useEffect(() => {
		if (disabled || state.skeleton || !autoFocus || doneAutoFocus.current) {
			return;
		}

		const autoFocusOptions: AutofocusOptions = typeof autoFocus === "object" ? autoFocus : {
			selectAll: false,
		};

		const [firstField] = Object.entries(stable.fields)
			.filter(([, field]) => stable.mounted[field.name])
			.map(([, field]) => field)
			.sort(({ order: a }, { order: b }) => a - b);

		if (!firstField) {
			return;
		}

		const mount = stable.mounted[firstField.name];

		if (!mount || typeof mount?.inputRef?.focus !== "function") {
			return;
		}

		doneAutoFocus.current = true;

		window.requestAnimationFrame(() => {
			mount.inputRef.focus();

			if (autoFocusOptions.selectAll && "select" in mount.inputRef) {
				mount.inputRef.select();
			}
		});
	}, [disabled, state.skeleton, autoFocus, stable.fields, stable.mounted]);

	const shownSections = useWrappedToggle(layout, state, "show");

	/**
	 * In order to use the SideNav on a big desktop we need to transform
	 * the sections array into an array of Items objects. The name will
	 * be the index of the section since this index corresponds to the
	 * section id.
	 */
	const sideNavItems: Item[] = useMemo(() => shownSections.map(({ title, id }) => ({
		label: title,
		name: id,
		attrs: {
			href: `#section-${formId}-${id}`,
		},
	})), [formId, shownSections]);

	const submitWarningContent = typeof state.submitWarning === "object" ? (
		<>
			<div>{state.submitWarning.lead}</div>
			<ul>
				{state.submitWarning.reasons.map(reason => (
					<li key={reason}>{reason}</li>
				))}
			</ul>
		</>
	) : (
		state.submitWarning
	);

	/**
	 * Unsaved changes dialog
	 */
	const dialogButtons: ButtonProps[] = [
		{
			label: "No, stay",
			onClick: () => handleDialogClose(false),
			intent: "secondary",
			variant: "contained",
		},
		{
			label: "Yes, leave",
			onClick: () => handleDialogClose(true),
			intent: "primary",
			variant: "contained",
		},
	];

	useLayoutEffect(() => {
		init({ fields, sections });
	}, [init, fields, sections]);

	const onSubmitProxy = useCallback<FormProps["onSubmit"]>((e) => {
		e.preventDefault();
		onSubmit && onSubmit(e);
	}, [onSubmit]);

	const buttonsWithDisable = useMemo(() => (buttons || []).map(button => ({
		...button,
		disabled: state.disabled ? true : button.disabled,
	})), [state.disabled, buttons]);

	const bottomActionsWithDisable = useMemo(() => (bottomActions || []).map(button => ({
		...button,
		disabled: state.disabled ? true : button.disabled,
	})), [state.disabled, bottomActions]);

	const fieldsWithDisable = useMemo(() => fields.map(field => ({
		...field,
		disabled: state.disabled ? true : field.disabled,
	})), [state.disabled, fields]);

	return (
		<FormContext.Provider value={formContextValue}>
			<StyledContainerForm
				data-testid="form-test-id"
				ref={formContainerRef}
				aria-busy={state.skeleton}
				role="form"
				aria-label={title}
				$fullHeight={fullHeight}
				className="Mos-Form"
			>
				<StyledForm
					autoComplete="off"
					onSubmit={onSubmitProxy}
					noValidate
				>
					{title && (
						<Top
							title={title}
							onBack={onBack}
							backLabel={backLabel}
							description={description}
							buttons={buttonsWithDisable}
							bottomBorder={sideNavItems.length < 2}
							hideSectionNav={hideSectionNav}
							collapse={topCollapseContainer}
							skeleton={state.skeleton}
						/>
					)}
					<StyledFormPrimary className="form-primary">
						{!hideSectionNav && sideNavItems.length > 1 && (
							<StyledSideNav
								label="Form sections"
								items={[sideNavItems]}
								active={String(activeSection)}
								onNav={onNav}
								collapse={sidebarCollapseContainer}
							/>
						)}
						<StyledFormContent ref={formContentRef} $spacing={spacing}>
							<Layout
								formId={formId}
								registerRef={registerRef}
								fields={fieldsWithDisable}
								sections={shownSections}
								spacing={spacing}
								methods={methods}
								skeleton={state.skeleton}
							/>
						</StyledFormContent>
					</StyledFormPrimary>
					{bottomSlot}
					{bottomActionsWithDisable.length > 0 && (
						<StyledFormActions $spacing={spacing}>
							<ButtonRow
								buttons={bottomActionsWithDisable}
								skeleton={state.skeleton}
							/>
						</StyledFormActions>
					)}
				</StyledForm>
			</StyledContainerForm>
			<Dialog
				buttons={dialogButtons}
				dialogTitle="Are you sure you want to leave?"
				open={dialogOpen}
				onClose={() => handleDialogClose?.(false)}
			>
				You have unsaved changes. If you leave all your changes will be lost.
			</Dialog>
			<Snackbar
				label={submitWarningContent}
				open={state.submitWarning.open}
				onClose={() => setSubmitWarning({ ...state.submitWarning, open: false })}
				autoHideDuration={4000}
			/>
		</FormContext.Provider>
	);
};

export default memo(Form);
