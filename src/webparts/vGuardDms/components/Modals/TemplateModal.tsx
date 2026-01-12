import * as React from 'react';
import { X, Download, Eye, FileText } from 'lucide-react';
import { SPFI } from '@pnp/sp';
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";

import { ITemplate, ITemplateModalProps } from './ModalConfig';
import { getSP } from '../../../../Config/pnpConfig';
import { LibraryConstants } from '../DocService/DocsLibraryConfig';
import styles from '../Styles/TemplateModal.module.scss'

const TemplateModal: React.FC<ITemplateModalProps> = ({ isOpen, onClose }) => {
    const _sp: SPFI = getSP();
    const [templates, setTemplates] = React.useState<ITemplate[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        if (isOpen) {
            loadTemplates();
        }
    }, [isOpen]);

    const loadTemplates = async () => {
        try {
            setLoading(true);
            const items = await _sp.web.lists
                .getByTitle(LibraryConstants.DOCUMENT_LIBRARY.TEMPLATES_Library)
                .items
                .select("Id", "Title", "FileRef", "Description")
                .filter("FSObjType eq 0")();

            setTemplates(items);
        } catch (error) {
            console.error('Error loading templates:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDownload = (template: ITemplate) => {
        window.open(template.FileRef, '_blank');
    };

    const handlePreview = (template: ITemplate) => {
        window.open(template.FileRef, '_blank');
    };

    if (!isOpen) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Select Template</h2>
                    <button className={styles.closeBtn} onClick={onClose}>
                        <X size={24} />
                    </button>
                </div>

                <div className={styles.body}>
                
                        <div className={styles.templateGrid}>
                            {templates.map((template) => (
                                <div key={template.Id} className={styles.templateCard}>
                                    <div className={styles.templateIcon}>
                                        <FileText size={32} />
                                    </div>
                                    <h3 className={styles.templateName}>{template.Title}</h3>
                                    <p className={styles.templateDesc}>{template.Description || 'No description'}</p>
                                    <div className={styles.actions}>
                                        <button
                                            className={styles.previewBtn}
                                            onClick={() => handlePreview(template)}
                                        >
                                            <Eye size={16} />
                                            Preview
                                        </button>
                                        <button
                                            className={styles.downloadBtn}
                                            onClick={() => handleDownload(template)}
                                        >
                                            <Download size={16} />
                                            Download
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    
                </div>
            </div>
        </div>
    );
};

export default TemplateModal;
