import type { Card } from "../../types/card";
import { BoardCard } from "../BoardCard/BoardCard";
import styles from "./BoardColumn.module.css";

type Props = {
  cards: Card[];
  onToggleDone?: (id: string, isDone: boolean) => void;
  onDelete?: (id: string, title: string) => void;
};

export function BoardColumn(props: Props) {
  return (
    <section className={styles.column}>
      <h2 className={styles.title}>К выполнению</h2>
      <div className={styles.cards}>
        {props.cards.map((card) => (
          <BoardCard
            key={card.id}
            id={card.id}
            title={card.title}
            isDone={card.isDone}
            onToggleDone={props.onToggleDone}
            onDelete={props.onDelete}
          />
        ))}
      </div>
    </section>
  );
}