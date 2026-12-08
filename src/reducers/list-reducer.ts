import type { ListType } from "@/types/list";
import type { ListItemType } from "@/types/list-item";
import { timeout } from "@dnd-kit/dom/utilities";
import { arrayMove } from "@dnd-kit/helpers";
import type { Draft } from "immer";

export type ListAction =
  | { type: "item_created"; listIndex: number; item: ListItemType }

  | { type: "item_removed"; listIndex: number ; itemIndex: number }
  | { type: 'lists_replaced', lists: ListType[]  }

    |{ type: "item_dragged_end";
    activeListIndex: number;
    overListIndex: number;
    activeItemIndex: number;
    overItemIndex?: number | null;}

  | {
      type: "item_moved_between_lists";
      fromListIndex: number;
      toListIndex: number;
      itemIndex: number;
    }

  
    // | { type: "item_dragged_end"; activeListIndex: number; activeItemIndex: number; overItemIndex: number }
     // | { type: "item_dragged_over"; activeListIndex: number; activeItemIndex: number; overItemIndex: number };

export function ListReducer(
  draft:Draft< ListType[]>, 
  action: ListAction
): void{

  switch (action.type) {
    case "item_created": {
      const list=draft[action.listIndex];

      list.items.push(action.item);
    
      return ;
    }
 case "item_removed": {
      const list=draft[action.listIndex];
      list.items.splice(action.itemIndex,1);
     
      return ;
    }




case "lists_replaced": {
  // draft در immer است، نیاز به بازگشت مستقیم مقدار جدید برای جایگزینی دارد

    draft.splice(0, draft.length, ...action.lists)
  return;
}





    // case "item_dragged_end": {
    //   //const {activeListIndex,activeItemIndex,overItemIndex}=action;
    //   if(action.activeItemIndex === action.overItemIndex)return;


    //   const activeList=draft[action.activeListIndex];
    //   activeList.items=arrayMove(
    //     activeList.items,action.activeItemIndex,action.overItemIndex);

    //   // const tolist=draft[action.toListIndex];
    //   // const [itemSelect]= list.items.splice(action.itemIndex,1);
    //   // tolist.items.push(itemSelect)
     
    //   return ;
    // }

//     case "item_dragged_end": {

//      const { activeListIndex, overListIndex, activeItemIndex, overItemIndex } = action;

//     console.debug()
//       // ۱. اگر جابه‌جایی درونِ خودِ یک لیست است
//       if (activeListIndex === overListIndex) {
//         if (overItemIndex === null || activeItemIndex === overItemIndex) return;
//         const activeList = draft[activeListIndex];
//         activeList.items = arrayMove(activeList.items, activeItemIndex, overItemIndex!);
//         return;
//       }

//       // ۲. انتقال بین دو لیست مختلف (یا رها کردن در لیست خالی)
//       const sourceList = draft[activeListIndex];
//       const targetList = draft[overListIndex];

//       if (!sourceList || !targetList) return;

//       // برداشتن آیتم از لیست مبدأ
//       const [movedItem] = sourceList.items.splice(activeItemIndex, 1);
//       if (!movedItem) return;

//       // اگر لیست مقصد خالی است (overItemIndex برابر با null است) یا آیتمی ندارد
//       if (targetList.items.length === 0 || overItemIndex === null || overItemIndex! < 0) {
//          console.log("move--",movedItem)
//         targetList.items.push(movedItem);
//       } else {
//         // اگر روی آیتم مشخصی در لیست مقصد رها شده
//         targetList.items.splice(overItemIndex!, 0, movedItem);
//       }
//       return;
// }

    case "item_dragged_end": {
      const { activeListIndex, overListIndex, activeItemIndex, overItemIndex } = action;

      const sourceList = draft[activeListIndex];
      const targetList = draft[overListIndex];
      if (!sourceList || !targetList) return ;





      
      // ۱. جابه‌جایی درون همان لیست
      if (activeListIndex === overListIndex) {
         //  console.log("۱. جابه‌جایی درون همان لیست")
        if (
          overItemIndex === null ||
          overItemIndex === undefined ||
          activeItemIndex === overItemIndex
        ) {
          return ;
        }
        sourceList.items = arrayMove(sourceList.items, activeItemIndex, overItemIndex);
        return ;
      }

        
          //console.log(activeListIndex, overListIndex, activeItemIndex, overItemIndex)

      // ۲. انتقال بین دو لیست متفاوت
      const [movedItem] = sourceList.items.splice(activeItemIndex, 1);
      if (!movedItem) return ;

      // console.log("۲. انتقال بین دو لیست متفاوت")
      //   console.log("movedItem",JSON.stringify(movedItem))
      // console.log( "sourceList.items",JSON.stringify( sourceList.items))

        
      if (overItemIndex === null || overItemIndex === undefined || isNaN(overItemIndex)) {
        // اگر روی لیست خالی یا بدنه ستون رها شده باشد
        targetList.items.push(movedItem);
      //  const indexItem5= sourceList.items.findIndex(x=>x.id==movedItem.id)
      //    console.log( "111sourceList.items",JSON.stringify( sourceList.items),indexItem5)

      //  if(indexItem5>-1) sourceList.items.splice(indexItem5,1)
      } else {

  


    //  const indexItem1= sourceList.items.findIndex(x=>x.id==movedItem.id)
    //            if(indexItem1>-1)sourceList.items.splice(indexItem1,1)

        
          // targetList.items.splice(overItemIndex as number, 0, movedItem);
      //  console.log( "222targetList.items",JSON.stringify( targetList.items))
       //   console.log( "222sourceList.items",JSON.stringify( sourceList.items))
     
       //  targetList.items.push(movedItem);


      //          console.log( "333sourceList.items",JSON.stringify( sourceList.items))
        // const indexItem2= targetList.items.findIndex(x=>x.id==movedItem.id)
        // //   console.log( "targetList.indexItem2",indexItem2)
        // if(targetList.items.filter(v=>v.id==movedItem.id).length>1){
        //   console.log( "cccctargetList.items",JSON.stringify( targetList.items))

        //    if(indexItem2>-1)targetList.items.splice(indexItem2,1)}

        // اگر روی یک آیتم خاص رها شده باشد
        targetList.items.splice(overItemIndex as number, 0, movedItem);
      //  targetList.items= arrayMove(targetList.items,activeItemIndex , overItemIndex!);
         //targetList.items.push(movedItem);
       // const safeIndex = Math.min(Math.max(overItemIndex, 0), targetList.items.length);
       // targetList.items.splice( movedItem);
       
      }
       
     // console.log( "targetList.items",JSON.stringify(targetList.items))
      return ;
    }


    case "item_moved_between_lists": {
      const { fromListIndex, toListIndex, itemIndex } = action;

      if (fromListIndex === toListIndex) return;

      const sourceList = draft[fromListIndex];
      const targetList = draft[toListIndex];

      if (!sourceList || !targetList) return;

      // برداشتن آیتم از لیست مبدأ
      const [movedItem] = sourceList.items.splice(itemIndex, 1);
      if (!movedItem) return;

      // افزودن به انتهای لیست مقصد
      // (در طول onDragOver موقعیت دقیق مهم نیست؛ onDragEnd آن را اصلاح می‌کند)
      targetList.items.push(movedItem);

      return;
    }


    default: {
      throw new Error("Unknon action.");
    }
  }
}
