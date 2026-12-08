import type { ListType } from "@/types/list";
import styles from "./List.module.css";
import { useRef, type ReactNode } from "react";
import MingcuteMore1Line from "@/icons/MingcuteMore1Line";
import IconButton from "../IconButton/IconButton";
import ListItem from "../ListItem/ListItem";
import MingcuteAddLine from "@/icons/MingcuteAddLine";
import ListItemModal from "../../Modals/ListItemModal/ListItemModal";
import {CollisionPriority, CollisionType} from '@dnd-kit/abstract';
import clsx from "clsx";
import { useDroppable } from "@dnd-kit/react";
import { useSortable } from "@dnd-kit/react/sortable";

type Props = {
  listIndex:number;
  list: ListType;

};
const List = function List({listIndex, list }: Props): ReactNode {
 
 const {isDropTarget, ref} = useDroppable({
    id:listIndex,
    type:  'column',
    accept: ['item'],
    //data:
   // collisionDetector:shapeIntersection
     collisionPriority: CollisionPriority.Low,
    
  });
// const pp = useSortable({
//      id:'list.id',
//      index:10,
//     type: 'item',
//     // collisionPriority: CollisionPriority.Low,
//     accept: ['item','column'],
//     //group:listIndex,
//   });
  const style = isDropTarget ? {background: '#00000030'} : undefined;
// style={{
//     minHeight: "150px",
//     background: isDropTarget ? "rgba(0, 255, 0, 0.2)" : "rgba(0, 0, 0, 0.05)",
//     border: "2px dashed #999",
//   }}
  

  const modalRef = useRef<HTMLDialogElement>(null);

  const handleCreateButtonClick = (): void => {
    modalRef.current?.showModal();
  };
 
  return (
    <div className={styles["list"]}>
      <div className={styles.header}>
        <div className={styles.title}>📚{list.title}</div>
        <div className={styles.action}>
          <IconButton>
            <MingcuteAddLine onClick={handleCreateButtonClick} />
          </IconButton>

          <IconButton>
            <MingcuteMore1Line />
          </IconButton>
        </div>
      </div>
     
      <ul className={clsx(styles.items )}  ref={ref} style={style} key={listIndex} id={ list.id} >
        {list.items.map((item,itemIndex) => (
         
            <ListItem key={item.id} listIndex={listIndex} itemIndex={itemIndex} item={item} listId={list.id}  />
          
        ))}
      </ul>
     
      <ListItemModal modalRef={modalRef} listIndex={listIndex} />
    </div>
  );
};
export default List;
