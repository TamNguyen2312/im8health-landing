export function formatCurrencyVND(value: number | string | undefined | null) {
	// Đảm bảo parse thành number trước khi format
	const numValue = typeof value === "string" ? parseFloat(value) : value;
	if (!numValue || isNaN(numValue)) return "0đ";

	// Làm tròn thành số nguyên (bỏ phần thập phân)
	const rounded = Math.round(numValue);

	// Format theo chuẩn Excel Việt Nam: 1.600.000đ
	// Sử dụng replace để đảm bảo dấu phân cách là dấu chấm
	return (
		new Intl.NumberFormat("vi-VN", {
			style: "decimal",
			minimumFractionDigits: 0,
			maximumFractionDigits: 0,
		}).format(rounded) + "đ"
	);
}

export function formatDate(d?: Date | string | null) {
	if (!d) return "-";
	try {
		return new Date(d).toLocaleString("vi-VN", {
			day: "2-digit",
			month: "2-digit",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});
	} catch {
		return "-";
	}
}

export const handleTooltipAnimation = () => ({
	clear: (r: React.MutableRefObject<number | null>) => {
		if (r.current) {
			window.clearTimeout(r.current);
			r.current = null;
		}
	},
	scheduleClose: (
		setOpen: React.Dispatch<React.SetStateAction<boolean>>,
		r: React.MutableRefObject<number | null>
	) => {
		// gọi lại hàm clear ở trên
		handleTooltipAnimation().clear(r);
		r.current = window.setTimeout(() => setOpen(false), 120);
	},
});

export const autoGenerateStringId = (prevId: string | undefined) => {
	let currId: string;
	do {
		currId = Math.random().toString(36).substring(2, 9);
	} while (prevId !== undefined && prevId === currId);
	return currId;
};

export const toUpperCaseAllLetters = (input: string) => {
	return input.replace(/\w\S*/g, (txt) => {
		return txt.toUpperCase();
	});
};

export const numberConverter = (input: string) => {
	return input.replace(/\D/g, "");
};

export const calDeliveryDate = (): string => {
	// Calculate delivery date (e.g., 5 days from now)
	const deliveryDate = new Date();
	deliveryDate.setDate(deliveryDate.getDate() + 5);
	const formattedDate = deliveryDate.toLocaleDateString("en-US", {
		weekday: "long",
		day: "numeric",
		month: "long",
	});
	return formattedDate;
};
