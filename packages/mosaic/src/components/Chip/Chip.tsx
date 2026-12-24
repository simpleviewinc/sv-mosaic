import type { ReactElement, HTMLAttributes } from "react";
import React, { useRef } from "react";

import ClearIcon from "@mui/icons-material/Clear";

import type { ChipsProps } from "./ChipTypes";
import { ChipLabelText, StyledChip, StyledChipDelete, VisuallyHidden } from "./Chip.styled";
import { useMosaicTranslation } from "@root/i18n";
import testIds from "@root/utils/testIds";

declare module "@mui/material/Chip" {
	interface ChipOwnProps {
		disableRipple: boolean;
	}
}

const Chip = ({
	children,
	selected = false,
	onDelete,
	label,
	fullWidth,
	variant: providedVariant,
	...props
}: ChipsProps & HTMLAttributes<HTMLDivElement>): ReactElement => {
	const { t } = useMosaicTranslation();
	const ref = useRef<HTMLDivElement>(undefined);
	const variant =
		providedVariant !== undefined ? providedVariant :
		(selected ? "primary" : "secondary");
	const isOption = props.role === "option";
	const isInteractive = Boolean(props.onClick);
	const isDisplaySelected = !isInteractive && !isOption && selected;
	const deleteLabel = label ? `${t("mosaic:common.remove")} ${label}` : t("mosaic:common.remove");

	return (
		<StyledChip
			{...props}
			$variant={variant}
			aria-selected={isOption ? selected : undefined}
			aria-pressed={isInteractive && !isOption ? selected : undefined}
			color="default"
			data-testid={testIds.CHIP}
			deleteIcon={(
				<StyledChipDelete
					type="button"
					aria-label={deleteLabel}
					data-testid={testIds.CHIP_DELETE_ICON}
					tabIndex={0}
				>
					<ClearIcon aria-hidden="true" />
				</StyledChipDelete>
			)}
			label={isDisplaySelected ? (
				<>
					<ChipLabelText>{label}</ChipLabelText>
					<VisuallyHidden>{`, ${t("mosaic:common.selected")}`}</VisuallyHidden>
				</>
			) : label}
			onDelete={onDelete}
			ref={ref}
			tabIndex={onDelete ? -1 : undefined}
			title={label}
			$fullWidth={fullWidth}
			disableRipple={props.onClick ? true : undefined}
		/>
	);
};

export default Chip;
