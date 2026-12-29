import { useEffect } from 'react';
import Image from 'next/image';
import './modalPhoto.scss';

const LOADING_DURATION_MS = 800;

const ModalPhoto = ({ openModal, closeModal, isLoading, setIsLoading }: any) => {

  useEffect(() => {
    if (!openModal || !isLoading) return;

    const timer = setTimeout(() => setIsLoading(false), LOADING_DURATION_MS);
    return () => clearTimeout(timer);
  }, [openModal, isLoading, setIsLoading]);

  if (!openModal) return null
  return (
    <div className="modalPhoto">
      {isLoading ? (
        <div className="boxPhoto">
          <div className="skeletonProfile skeletonProfileImage"></div>
        </div>
      ) : (
        <div className="boxPhoto">
          <Image src="/wanda-azhar.jpg" alt='wanda azhar' width={100} height={100} />
          <div className="btnClosePhoto" onClick={() => closeModal()}></div>
        </div>

      )
      }

    </div>
  );
}

export default ModalPhoto;