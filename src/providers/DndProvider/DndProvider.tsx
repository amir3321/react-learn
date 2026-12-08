// import { PointerActivationConstraints } from "@dnd-kit/dom";

// import { DragDropProvider, PointerSensor } from "@dnd-kit/react";
import { DragDropProvider } from "@dnd-kit/react";

import { useState, type PropsWithChildren, type ReactNode } from "react";
import {move} from '@dnd-kit/helpers';
import { Draggable, type DragOperation, type DragStartEvent } from "@dnd-kit/abstract";

type Props=PropsWithChildren;
export default function DndProvider({children}:Props):ReactNode{

    // const [activeData,setActiveData]=useState<Draggable | null>(null);

    // const handleDragStart=(e:DragStartEvent):void=>{
    //     setActiveData(e.operation.source?.data.current)
    // }
    return(
         <DragDropProvider
            // onDragOver={(event) => {
            //     setItems((items) => move(items, event));
            // }}
          //  onDragStart={handleDragStart}
             >
        
        {/* {children} */}
        </DragDropProvider>
    )

}


//     sensors={(defaults) => [
//     ...defaults.filter((sensor) => sensor === PointerSensor),
//     PointerSensor.configure({
//       activationConstraints: [
//         // Drag starts after the pointer moves 8px
//         new PointerActivationConstraints.Distance({value: 8}),
//         // ...or after holding for 200ms with up to 10px tolerance
//         new PointerActivationConstraints.Delay({value: 200, tolerance: 10}),
//       ],
//     }),
//   ]}