import cartApi from "@/apis/cart.api";
import { clearHttpClientAuth } from "@/axios/httpClient";
import type { CartItemResponse } from "@/types/cart.type";
import type { ProfileType } from "@/types/profile.type";
import type { ApiErrorResponse } from "@/types/response.type";
import {
	clearLS,
	getAccessTokenFromLS,
	getProfileFromLS,
} from "@/utils/auth.util";
import { useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
} from "react";
import { toast } from "react-toastify";

const getApiErrorMessage = (error: unknown, fallback: string) => {
	if (error instanceof AxiosError) {
		return (
			(error.response?.data as ApiErrorResponse | undefined)?.message ??
			error.message ??
			fallback
		);
	}
	return fallback;
};

interface AppContextInterface {
	// auth
	isAuthenticated: boolean;
	setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
	profile: ProfileType | null;
	setProfile: React.Dispatch<React.SetStateAction<ProfileType | null>>;

	// cart
	cartItems: CartItemResponse[];
	cartLoading: boolean;
	refreshCart: () => Promise<void>;
	addToCart: (courseId: number, quantity?: number) => Promise<void>;
	removeFromCart: (cartItemId: number) => Promise<void>;
	clearCart: () => Promise<void>;
	cartCount: number;
	cartSubtotal: number;
	isProductInCart: (courseId: number) => boolean;

	reset: () => void;
}

export const getInitialAppContext: () => AppContextInterface = () => ({
	// auth
	isAuthenticated: Boolean(getAccessTokenFromLS()),
	setIsAuthenticated: () => null,
	profile: getProfileFromLS() as ProfileType | null,
	setProfile: () => null,

	// cart defaults
	cartItems: [],
	cartLoading: false,
	refreshCart: async () => {},
	addToCart: async () => {},
	removeFromCart: async () => {},
	clearCart: async () => {},
	cartCount: 0,
	cartSubtotal: 0,
	isProductInCart: () => false,
	reset: () => null,
});

const initialAppContext = getInitialAppContext();

export const AppContext = createContext<AppContextInterface>(initialAppContext);

export const AppProvider = ({
	children,
	defaultValue = initialAppContext,
}: {
	children: React.ReactNode;
	defaultValue?: AppContextInterface;
}) => {
	const queryClient = useQueryClient();

	// auth
	const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
		defaultValue.isAuthenticated
	);
	const [profile, setProfile] = useState<ProfileType | null>(
		defaultValue.profile
	);
	const isStudent = useMemo(
		() =>
			profile?.roles?.some((role) => role.role_name === "student") ??
			false,
		[profile]
	);
	const shouldUseCart = isAuthenticated && isStudent;

	// cart
	const [cartItems, setCartItems] = useState<CartItemResponse[]>(
		defaultValue.cartItems
	);
	const [cartLoading, setCartLoading] = useState<boolean>(
		defaultValue.cartLoading ?? false
	);

	const syncCartState = useCallback(
		(cart?: { items?: CartItemResponse[] } | null) => {
			setCartItems(cart?.items ?? []);
		},
		[]
	);

	const refreshCart = useCallback(async () => {
		if (!shouldUseCart) {
			setCartItems([]);
			return;
		}
		setCartLoading(true);
		try {
			const res = await cartApi.getCart();
			syncCartState(res.data.data);
		} catch (error) {
			console.error("Failed to load cart", error);
			if (error instanceof AxiosError) {
				const status = error.response?.status;
				if (status === 401 || status === 403) {
					setCartItems([]);
				} else {
					const message = getApiErrorMessage(
						error,
						"Không thể tải giỏ hàng"
					);
					toast.error(message);
				}
			} else {
				toast.error("Không thể tải giỏ hàng");
			}
		} finally {
			setCartLoading(false);
		}
	}, [shouldUseCart, syncCartState]);

	useEffect(() => {
		void refreshCart();
	}, [refreshCart]);

	const addToCart = useCallback(
		async (courseId: number, quantity = 1) => {
			if (!courseId || !shouldUseCart) {
				if (!shouldUseCart) {
					toast.error("Chỉ học viên mới được sử dụng giỏ hàng");
				}
				return;
			}
			try {
				const res = await cartApi.addItem({
					course_id: courseId,
					quantity,
				});
				syncCartState(res.data.data);
				toast.success(
					res.data.message || "Đã thêm khóa học vào giỏ hàng"
				);
			} catch (error) {
				const message = getApiErrorMessage(
					error,
					"Không thể thêm khóa học vào giỏ hàng"
				);
				toast.error(message);
				throw error;
			}
		},
		[shouldUseCart, syncCartState]
	);

	const removeFromCart = useCallback(
		async (cartItemId: number) => {
			if (!shouldUseCart) {
				toast.error("Chỉ học viên mới được sử dụng giỏ hàng");
				return;
			}
			try {
				const res = await cartApi.removeItem(cartItemId);
				syncCartState(res.data.data);
				toast.success(
					res.data.message || "Đã xóa khóa học khỏi giỏ hàng"
				);
			} catch (error) {
				const message = getApiErrorMessage(
					error,
					"Không thể xóa khóa học khỏi giỏ hàng"
				);
				toast.error(message);
				throw error;
			}
		},
		[shouldUseCart, syncCartState]
	);

	const clearCart = useCallback(async () => {
		if (!shouldUseCart) {
			toast.error("Chỉ học viên mới được sử dụng giỏ hàng");
			return;
		}
		try {
			const res = await cartApi.clearCart();
			syncCartState(res.data.data);
			toast.success(res.data.message || "Đã xóa giỏ hàng");
		} catch (error) {
			const message = getApiErrorMessage(error, "Không thể xóa giỏ hàng");
			toast.error(message);
			throw error;
		}
	}, [shouldUseCart, syncCartState]);

	const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
	const cartSubtotal = useMemo(
		() => cartItems.reduce((sum, i) => sum + i.unit_price * i.quantity, 0),
		[cartItems]
	);

	const cartCourseIdSet = useMemo(
		() => new Set(cartItems.map((i) => i.course_id)),
		[cartItems]
	);
	const isProductInCart = (courseId: number) => cartCourseIdSet.has(courseId);

	const reset = () => {
		clearLS();
		clearHttpClientAuth();
		queryClient.clear();
		setIsAuthenticated(false);
		setProfile(null);
		setCartItems([]);
		setCartLoading(false);
	};

	// Khi đăng xuất hoặc đổi tài khoản, dọn cache để không hiển thị dữ liệu user cũ
	useEffect(() => {
		if (!isAuthenticated) {
			queryClient.clear();
		}
	}, [isAuthenticated, queryClient]);

	return (
		<AppContext.Provider
			value={{
				isAuthenticated,
				setIsAuthenticated,
				profile,
				setProfile,
				cartItems,
				cartLoading,
				refreshCart,
				addToCart,
				removeFromCart,
				clearCart,
				cartCount,
				cartSubtotal,
				isProductInCart,
				reset,
			}}
		>
			{children}
		</AppContext.Provider>
	);
};

// optional convenience hook
export const useAppContext = () => useContext(AppContext);
