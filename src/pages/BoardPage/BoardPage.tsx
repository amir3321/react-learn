import Board from "@/components/Board/Board";
import { BoardContext } from "@/context/board-context";
import styles from "@/pages/BoardPage/BoardPage.module.css";
import BoardProvider from "@/providers/BoardProvider";
import { DragDropProvider } from "@dnd-kit/react";
import {  use, useRef, type ReactNode } from "react";
import { isSortable } from '@dnd-kit/react/sortable';
import { OptimisticSortingPlugin } from "@dnd-kit/dom/sortable";
import { move } from "@dnd-kit/helpers";
import { flushSync } from "react-dom";

function BoardPageContent():ReactNode {
  // const { lists, dispatchLists } = use(BoardContext);

  // const handleDragEnd = (event: DragEndEvent) => {
  //   // اینجا از lists استفاده کن و dispatchLists را صدا بزن
  // };

// const withoutOptimisticSorting = (defaults: any[]): any[] =>
//   defaults.filter((p) => p !== OptimisticSortingPlugin);






const {lists, dispatchLists}= use(BoardContext);
  console.log("pageBoard", lists)

  //const snapshot = useRef(structuredClone(lists));


// const handleDragEnd=(event):void=>{
//    //const { operation, canceled } = event;
//    if (event.canceled) return;

//     // move مقدار جدید lists را برمی‌گرداند (بدون تغییر state اصلی)
//     const newLists = move(lists, event);

//     // اگر مرجع تغییر نکرده، یعنی جابه‌جایی معناداری وجود ندارد
//     if (newLists === lists) return;

//     // ارسال به reducer برای جایگزینی کل state
//     dispatchLists({
//       type: 'lists_replaced',
//       lists: newLists,
//     });
// }

const handleDragOver = (event):void => {


 
  const { source, target } = event.operation;
  if (!source || !isSortable(source)) return;
  

   

 const { initialIndex, index, initialGroup, group } = source;

console.log(initialIndex, index, initialGroup, group)

//   // پیدا کردن listId که آیتم در حال حاضر در آن قرار دارد (از طریق group)
//   const currentGroup = initialGroup; 
//   const targetListIndex =currentGroup as number;   // lists.findIndex(l => l.id === currentGroup);
//   if (targetListIndex === -1) return;

// console.log(currentGroup)
// console.log(targetListIndex)

//   // پیدا کردن موقعیت آیتم در وضعیت فعلی
//   let sourceListIndex = -1, sourceItemIndex = -1;
//   lists.forEach((list, lIdx) => {
//     const iIdx = list.items.findIndex(i => i.id === source.id);
//     if (iIdx !== -1) { sourceListIndex = lIdx; sourceItemIndex = iIdx; }
//   });
//   if (sourceListIndex === -1) return;
// console.log(sourceListIndex)
//console.log(sourceItemIndex)
  // اگر لیست تغییر کرده، فوراً آیتم را منتقل کنید
  //if (sourceListIndex !== targetListIndex) {
    dispatchLists({
      type: 'item_moved_between_lists', // اکشن جدید
      fromListIndex: initialGroup as number,
      toListIndex: group as number,
      itemIndex: initialIndex,
    });
 // }
};



 const handleDragEnd = (event: any): void => {





    const { operation, canceled } = event;
    if (canceled || !operation || !operation.target) return;





    const source = operation.source;
    const target = operation.target;


  const { initialIndex, index, initialGroup, group } = source;
 console.log("initialIndex:", initialIndex);
 console.log("index:", index);
 console.log("initialGroup:", initialGroup);
 console.log("group:", group);



    // تشخیص لیست و ایندکس مبدأ
    const activeListIndex = initialGroup;// Number(source.group ?? source.sortable?.group);
    const activeItemIndex =initialIndex;// Number(source.sortable?.index ?? source.index);

console.log("activeListIndex",activeListIndex)
console.log("activeItemIndex",activeItemIndex)

    // تشخیص لیست مقصد
    // اگر روی خود ستون رها شده باشد target.type === 'column' است
    // اگر روی یک آیتم رها شده باشد target.group لیست مقصد را مشخص می‌کند
    let overListIndex = -1;
    let overItemIndex: number | null = null;

console.log("target.type",target.type)


    if (target.type === "column") {
      overListIndex = Number(target.id);
      overItemIndex = null; // به انتهای لیست می‌رود
    } else {
      overListIndex =group;// Number(target.group ?? target.sortable?.group);
      overItemIndex =index;//   Number(target.sortable?.index ?? target.index);
    }
console.log("overListIndex",overListIndex)
console.log("overItemIndex",overItemIndex)

    if (isNaN(activeListIndex) || isNaN(overListIndex)) return;

    // اگر مبدأ و مقصد یکی بود و ایندکس تغییر نکرده بود کاری نکن
    if (activeListIndex === overListIndex && activeItemIndex === overItemIndex) {
      return;
    }


      flushSync(() => {
    dispatchLists({
      type: "item_dragged_end",
      activeListIndex,
      overListIndex,
      activeItemIndex,
      overItemIndex,
    })});
  };






  return (
    <DragDropProvider  
   // plugins={withoutOptimisticSorting }
    //onDragOver={handleDragOver}
       onDragEnd={handleDragEnd} 
         >
      <div className={styles["board-page"]}>
        <Board />
      </div>
    </DragDropProvider>
  );
}



export const BoardPage = (): ReactNode => {
   
  return (
     <BoardProvider>
      <BoardPageContent />
    </BoardProvider>
  );
};
