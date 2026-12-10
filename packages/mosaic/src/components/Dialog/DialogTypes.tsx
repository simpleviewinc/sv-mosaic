import type { ReactNode } from "react";
import type { ButtonProps } from "../Button";

export interface DialogProps {
	/**
	 * Dialog content, usually the included sub-components.
	 */
	children: ReactNode;
	/**
	 * Required modal title
	 */
	dialogTitle: string;
	/**
	 * If true, the dialog is shown
	 */
	open: boolean;
	/**
	* Array of buttons provided to the Form.
	*/
	buttons?: ButtonProps[];
	/**
	 * Called when the user dismisses the dialog with Escape or a backdrop click.
	 */
	onClose?: () => void;
	/**
	 * Id of an element that describes the dialog. Forwarded as
	 * `aria-describedby` on the dialog root when set. The caller must render
	 * a matching element (usually inside the dialog body) with that id.
	 */
	"aria-describedby"?: string;
}
