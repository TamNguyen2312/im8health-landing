import * as React from "react";

const MOBILE_BREAKPOINT = 768;

interface UseIsMobileProps {
	breakpoint?: number;
}

export function useIsMobile({ breakpoint }: UseIsMobileProps = {}) {
	const [isMobile, setIsMobile] = React.useState<boolean | undefined>(
		undefined
	);

	React.useEffect(() => {
		const currentBreakpoint = breakpoint ?? MOBILE_BREAKPOINT;
		const mql = window.matchMedia(
			`(max-width: ${currentBreakpoint - 1}px)`
		);
		const onChange = () => {
			setIsMobile(mql.matches);
		};

		mql.addEventListener("change", onChange);
		setIsMobile(mql.matches);

		return () => mql.removeEventListener("change", onChange);
	}, [breakpoint]);

	return !!isMobile;
}

export function useIsMinWidth({ breakpoint }: UseIsMobileProps = {}) {
	const [isMatch, setIsMatch] = React.useState<boolean | undefined>(
		undefined
	);

	React.useEffect(() => {
		const currentBreakpoint = breakpoint ?? MOBILE_BREAKPOINT;
		const mql = window.matchMedia(`(min-width: ${currentBreakpoint}px)`);
		const onChange = () => {
			setIsMatch(mql.matches);
		};

		mql.addEventListener("change", onChange);
		setIsMatch(mql.matches);

		return () => mql.removeEventListener("change", onChange);
	}, [breakpoint]);

	return !!isMatch;
}
