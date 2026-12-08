import styles from "@/Modals/FormModal/FormModal.module.css";
import {
  useRef,
  type ComponentProps,
  type ReactNode,
  type RefObject,
} from "react";
import Modal from "../Modal/Modal";

import Button from "../../components/Button/Button";


type ModalProps={
  modalRef:ComponentProps<typeof Modal>["ref"],
  heading:ComponentProps<typeof Modal>["heading"],
}
type FormPops= Omit<ComponentProps<'form'>, "ref" > & {
  formRef?:RefObject<HTMLFormElement | null>;
  extraActions?:ReactNode;
};

type Props = ModalProps & FormPops;

export default function FormModal({
  modalRef,
  heading,
  formRef,
  extraActions,
  children,
  ...otherProps
}: Props): ReactNode {
  
  const internalFormRef = useRef<HTMLFormElement>(null);

  const handleModalClose = (): void => {
        internalFormRef.current?.reset();
    };

    const handleCancelButtonClick = (): void => {
      
      modalRef.current?.close();
    };
    

  return (
    <Modal
      ref={modalRef}
      contentClassName={styles["form-modal"]}
      heading={heading}
      onClose={handleModalClose}

    >
      <form ref={(node)=>{internalFormRef.current=node;if(formRef)formRef.current=node;}}  {...otherProps} >
      {children}
        <div className={styles.action}>
          {extraActions}
          <Button type="reset" className={styles.cancel} onClick={handleCancelButtonClick}>
            Cancel
          </Button>
          <Button color="primary">Submit</Button>
        </div>
      </form>
    </Modal>
  );
}
