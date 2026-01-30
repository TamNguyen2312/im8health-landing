import paths from "@/constants/path.constant";
import { searchSchema, type SearchType } from "@/types/search.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export default function useSearchProducts() {
	const navigate = useNavigate();

	const { register, handleSubmit } = useForm<SearchType>({
		defaultValues: {
			name: "",
		},
		resolver: zodResolver(searchSchema),
	});

	const onSubmitSearch = handleSubmit((data) => {
		const keyword = data.name?.trim() || "";
		if (!keyword) return;
		console.log("Navigating to search with keyword:", keyword);
		navigate(`${paths.courses}?search=${encodeURIComponent(keyword)}`);
	});

	return { onSubmitSearch, register };
}
