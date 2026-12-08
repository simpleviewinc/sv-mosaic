import styled from "styled-components";
import theme from "@root/theme";
import { Column } from "@root/components/common";
import ButtonRow from "@root/components/ButtonRow";

export const TitleBarWrapper = styled(Column)`
	border-bottom: 1px solid ${theme.color.gray[300]};
	padding: ${theme.spacing(5, 6)};
	width: 100%;
	gap: ${theme.spacing(4)};
`;

export const StyledWrapper = styled.div`
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
	row-gap: ${theme.spacing(2)};
	width: 100%;

	& > .left {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		row-gap: ${theme.spacing(2)};
		min-width: 0;
	}

	& > .left > *:last-child {
		display: flex;
		margin-right: 0px;
	}

	& > .left h1 {
		line-height: 33px;
		margin-right: 16px;
		max-width: 916px;
		overflow-wrap: anywhere;
	}
`;

export const TitleBarButtons = styled(ButtonRow)`
	row-gap: ${theme.spacing(2)};
	min-width: 0;
`;
