export interface CartItem {
  id: string;
  name: string;
}
export type EventHandler = (payload: CartItem) => void;
