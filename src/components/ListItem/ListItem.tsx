import styles from './ListItem.module.css';
import { type ReactNode,type MouseEvent, use, type PropsWithChildren, type ComponentProps } from 'react';
import type { ListItemType } from '@/types/list-item';
import IconButton from '../IconButton/IconButton';
import MingcuteDelete2Line from '@/icons/MingcuteDelete2Line';
import { BoardContext } from '@/context/board-context';
import { toast } from 'react-toastify';
import clsx from 'clsx';
import { useSortable } from '@dnd-kit/react/sortable';


type Props={
  listIndex:number;
  itemIndex:number;
  item:ListItemType;
  listId:string;
  // ref:React.Ref<HTMLDivElement> | undefined;  


}
const ListItem= function ListItem ({listId, listIndex,itemIndex,item,...otherProps}:Props): ReactNode  {

const {ref,isDragging} = useSortable({
    id:item.id,
    index:itemIndex,
    type: 'item',
    // collisionPriority: CollisionPriority.Low,
    accept: ['item'],
    group:listIndex,
  });



 const {dispatchLists}= use(BoardContext);

  const handleRemoveButtonClick=(e:MouseEvent<HTMLButtonElement>):void=>{
    e.stopPropagation();
  dispatchLists({type:'item_removed',listIndex,itemIndex})
    // remove(listId,item.id);
    // deactivate();
    toast.success("Item Removed Successfull.");
  }
  return (
    
     <li   ref={ref}  { ...otherProps}  className={clsx( styles['list-item'])} style={{
    pointerEvents: isDragging ? 'none' : undefined,
    opacity: isDragging ? 0.4 : 1,
  }}  data-dragging={isDragging}>
    
      {/* <div className={clsx( styles['list-item'],item.id==activeItemId && styles.active)} onClick={handleListItemClick}> */}
       {item.title}
       <IconButton className={styles['remove-icon']} onClick={handleRemoveButtonClick}>
        <MingcuteDelete2Line/>
       </IconButton>
      
   </li>
 
    
  );
};

export default ListItem;