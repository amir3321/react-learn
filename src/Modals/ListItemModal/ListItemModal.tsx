import styles from "@/Modals/ListItemModal/ListItemModal.module.css";
import {
  use,
  useRef,
  useState,

  type ComponentProps,
  type ReactNode,
  type SubmitEvent,
} from "react";

import TextInput from "../../components/TextInput/TextInput";

import { BoardContext } from "@/context/board-context";
import { toast } from "react-toastify";
import FormModal from "../FormModal/FormModal";
import type { ListItemType } from "@/types/list-item";

type Values=Omit<ListItemType,'id'>;

type Props = Pick<ComponentProps<typeof FormModal>, "modalRef"> & {
  listIndex: number;
};

export default function ListItemModal({
  listIndex,
  modalRef
  
}: Props): ReactNode {
  
  const [titleError, setTitleError] = useState<string | null>(null);

  const { dispatchLists } = use(BoardContext);

    const handleFormSubmit = (e: SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault();
   
    const formData=new FormData(e.currentTarget);
    const values:Values={
      title:formData.get('title')as string
    }
    
    
    if (!validateTitle(values.title)) {
      return;
    }
    const id = globalThis.crypto.randomUUID();
    dispatchLists({type:'item_created',listIndex,item:{ id, ...values }});
    
    toast.success("Item created successfully.");

    modalRef.current?.close();
  };
  const validateTitle = (title: unknown): boolean => {
    if (typeof title !== "string") {
      setTitleError("Title must be string.");
      return false;
    }
    if (title.length === 0) {
      setTitleError("Title can not empty.");
      return false;
    }

    if (title.length < 3) {
      setTitleError("Title must be at least 3 characters.");
      return false;
    }

    setTitleError(null);
    return true;
  };
  const handleFormReset =():void=>{
    setTitleError(null);
  }
 
  return (
    <FormModal
      modalRef={modalRef}
     
      heading="Create new Item"
      onReset={handleFormReset}
       onSubmit={handleFormSubmit}
      
    >
      
        <TextInput
          label="Title"
          name="title"
          type="text"
          error={titleError}
         
        />
        
    </FormModal>
  );
}
