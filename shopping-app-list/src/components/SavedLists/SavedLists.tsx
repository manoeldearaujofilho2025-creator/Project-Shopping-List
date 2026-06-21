import { useShoppingListContext } from "../../contexts";
import type { SavedListsProps } from "./SavedLists.types";

export const SavedLists = ({ onClose }: SavedListsProps) => {
  const { savedLists } = useShoppingListContext();

  const handleSendWhatsappData = (listName: string) => {
    const message =
      `Lista de Compras - ${listName}\n\n` +
      savedLists
        .find((list) => list.name === listName)
        ?.items.map(
          (item) => `Item: ${item.name} - Quantidade: ${item.quantity}`,
        )
        .join("/n");

        const whatsappUrl = `https://api.whatsapp.com/send?phone=+5588994860815&text=${encodeURIComponent(message)}`

        window.open(whatsappUrl, '_blank')
  };
  return (
    <div>
      <h2>Listas Salvas</h2>
      <ul>
        {savedLists.map((savedLists, index) => (
          <li key={index}>
            <strong>{savedLists.name}</strong>
            <ul>
              {savedLists.items.map((item, idx) => (
                <li key={idx}>
                  {item.name} - {item.quantity}
                </li>
              ))}
            </ul>
            <button onClick={() => handleSendWhatsappData(savedLists.name)}>
              Enviar para o Whatsapp
            </button>
          </li>
        ))}
      </ul>
      <button onClick={onClose}>Fechar</button>
    </div>
  );
};
