import React, { useCallback, useId, memo, useLayoutEffect, useRef } from "react";
import type { CheckboxProps } from "./CheckboxTypes";

import { StyledCheckbox } from "./Checkbox.styled";
import testIds from "@root/utils/testIds";
import CheckboxIcon from "./CheckboxIcon";
import { OptionField } from "../common/OptionField";
import useMountWarning from "@root/utils/hooks/useMountWarning/useMountWarning";

const Checkbox = (props: CheckboxProps) => {
	const fallbackId = useId();
	const id = props.id || fallbackId;
	const { label } = props;
	const ariaLabel = props["aria-label"];
	const ariaLabelledBy = props["aria-labelledby"];
	const inputAriaLabel = ariaLabelledBy ? ariaLabel : ariaLabel ?? label;
	const inputRef = useRef<HTMLInputElement>(null);
	const indeterminate = Boolean(props.indeterminate);

	// MUI only reflects indeterminate visually (the icon and a
	// `data-indeterminate` attribute). The native `indeterminate`
	// property is what exposes the mixed state to assistive technology. The
	// browser clears it on click, so it is re-applied after every render and
	// after every change, even when the parent does not re-render.
	useLayoutEffect(() => {
		if (inputRef.current) {
			inputRef.current.indeterminate = indeterminate;
		}
	});

	const { onChange } = props;
	const handleChange = useCallback<NonNullable<CheckboxProps["onChange"]>>((event, checked) => {
		event.target.indeterminate = indeterminate;
		onChange?.(event, checked);
	}, [indeterminate, onChange]);

	// `aria-label`/`aria-labelledby` becomes the input's accessible name and
	// hides the visible label from assistive technology, so the announced name
	// and the visible text can silently diverge (WCAG 2.1 SC 2.5.3).
	useMountWarning(
		"[MOS Checkbox] Both a visible `label` and an `aria-label`/`aria-labelledby` were provided. The aria attribute takes precedence as the checkbox's accessible name and overrides the visible label for assistive technology. WCAG 2.1 SC 2.5.3 requires the accessible name to contain the visible label text.",
		Boolean(label && (ariaLabel || ariaLabelledBy)),
	);

	return (
		<OptionField
			id={id}
			label={label}
			description={props.description}
			disabled={props.disabled}
			data-testid="label-test-id"
			control={(
				<StyledCheckbox
					data-testid={testIds.CHECKBOX_WRAPPER}
					className={`
						custom-checkbox
						${props.checked ? "checked" : ""}
						${props.className ? props.className : ""}
					`}
					edge={props.edge}
					checked={props.checked}
					onClick={props.onClick}
					onChange={handleChange}
					indeterminate={props.indeterminate}
					inputRef={inputRef}
					id={id}
					value={props.value}
					icon={<CheckboxIcon />}
					checkedIcon={<CheckboxIcon checked />}
					indeterminateIcon={<CheckboxIcon indeterminate />}
					disableRipple
					disabled={props.disabled}
					slotProps={{
						input: {
							"aria-label": inputAriaLabel,
							"aria-labelledby": ariaLabelledBy,
							"aria-describedby": props["aria-describedby"],
						},
					}}
				/>
			)}
		/>
	);
};

export default memo(Checkbox);
