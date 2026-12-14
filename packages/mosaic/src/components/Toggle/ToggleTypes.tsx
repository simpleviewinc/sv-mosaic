import type { FormControlLabelProps as MUIFormControlLabelProps } from "@mui/material/FormControlLabel";
import type { MosaicFieldProps } from "@root/components/Field";
import type { ToggleInputSettings } from "@root/components/Field/FormFieldToggle";

export interface ToggleProps {
	/**
   * If true, the component is checked
   */
	checked?: boolean;
	/**
   * Indicates whether the toggle switch is disabled.
   */
	disabled?: boolean;
	/**
	 * Id applied to the switch input. When omitted, a React id is generated.
	 * Form fields should pass the Field-provided `${name}-input` id so the
	 * outer field label can associate via htmlFor.
	 */
	id?: string;
	/**
   * Significant name related to its toggle switch.
   * Optional so FormFieldToggle can pass `toggleLabel?` through unchanged.
   */
	label?: string;
	/**
   * The position of the label.
   */
	labelPlacement?: MUIFormControlLabelProps["labelPlacement"];
	/**
   * Indicates whether the toggle switch is required or not.
   */
	required?: boolean;
	/**
	 * When true (default), apply the side `label` as the switch's aria-label.
	 * Set false when a surrounding field label already names the control
	 * (for example FormFieldToggle with a visible Field label).
	 */
	applyLabelAsAriaLabel?: boolean;
	/**
	 * Change function inherit from the FormFieldToggle parent component.
	 */
	onChange?: MosaicFieldProps<"toggle", ToggleInputSettings, boolean>["onChange"];
	/**
	 * OnBlur function inherit from the FormFieldToggle parent component.
	 */
	onBlur?: MosaicFieldProps<"toggle", ToggleInputSettings, boolean>["onBlur"];
	/**
	 * Id of an element describing this toggle, applied as
	 * aria-describedby on its input.
	 */
	describedById?: string;
}
