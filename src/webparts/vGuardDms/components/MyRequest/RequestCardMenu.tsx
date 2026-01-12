import * as React from 'react';
import { Eye, Activity } from 'lucide-react';
import { IRequestItem } from './helperConfig';
import styles from '../MyRequest/RequestCardMenu.module.scss';
//import DocumentPreviewModal from '../Modals/DocumentPreviewModal';
import TrackProgressModal from '../Modals/TrackProgressModal';

interface IRequestCardMenuProps {
    request: IRequestItem;
    onClose: () => void;
}

const RequestCardMenu: React.FC<IRequestCardMenuProps> = ({ request, onClose }) => {
 //   const [showPreviewModal, setShowPreviewModal] = React.useState(false);
    const [showProgressModal, setShowProgressModal] = React.useState(false);

    const handlePreviewClick = () => {
       const documentUrl = request.FolderURL;
        if(documentUrl) {
           window.open(documentUrl, '_blank');
        }
    }

    const handleTrackProgressClick = () => {
        setShowProgressModal(true);
        onClose();
    }

    const getDocumentName = (url: string) => {
        if (!url) return 'Unknown Document';
        const parts = url.split('/');
        return decodeURIComponent(parts[parts.length - 1]) || 'Unknown Document';
    };


    return(
        <>
           <div className={styles.menu}>
             <button className={styles.menuItem} onClick={handlePreviewClick}>
                  <Eye size={16}/>
                  <span>Document Preview</span>
             </button>

             <button className={styles.menuItem} onClick={handleTrackProgressClick}>
                 <Activity size={16}/>
                 <span>Track Progress</span>
             </button>
           </div>


           {/* <DocumentPreviewModal
              isOpen={showPreviewModal}
              onClose={() => setShowPreviewModal(false)}
              documentUrl={request.FolderURL}
              documentName={getDocumentName(request.FolderURL)}
           /> */}



           <TrackProgressModal
             isOpen={showProgressModal}
             onClose={() => setShowProgressModal(false)}
             request={request}
           />
        </>
    )
}


export default RequestCardMenu;


