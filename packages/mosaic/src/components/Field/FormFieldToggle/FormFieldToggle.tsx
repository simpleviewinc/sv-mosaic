import type { ReactElement } from "react";

import * as React from "react";
import { memo } from "react";

import type { MosaicFieldProps } from "@root/components/Field";
import type { ToggleInputSettings, FieldDefToggleData } from "./FormFieldToggleTypes";

import Toggle from "@root/components/Toggle";
import { FormFieldSwitchSkeleton } from "./FormFieldToggleSkeleton";

const FormFieldToggle = (
	props: MosaicFieldProps<"toggle", ToggleInputSettings, FieldDefToggleData>,
): ReactElement => {
	const {
		fieldDef,
		onBlur,
		onChange,
		value,
		disabled,
		skeleton,
		instructionTextId,
		id,
	} = props;

	if (skeleton) {
		return <FormFieldSwitchSkeleton />;
	}

	const hasFieldLabel = Boolean(fieldDef?.label) && !fieldDef?.hideLabel;
	const switchId = id ?? (fieldDef?.name ? `${fieldDef.name}-input` : undefined);

	return (
		<Toggle
			id={switchId}
			disabled={disabled}
			checked={value}
			label={fieldDef?.inputSettings?.toggleLabel}
			applyLabelAsAriaLabel={!hasFieldLabel}
			onChange={onChange}
			onBlur={onBlur}
			describedById={instructionTextId}
		/>
	);
};

export default memo(FormFieldToggle);
