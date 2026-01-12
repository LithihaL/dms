export interface IRequestItem {
    ID: number;
    RequestId: string; 
    FolderURL: string;
    Status: string;  // "InProgress", "Completed", "Rejected"
    Level_Status: string;  // "L1 Pending", "L2 Pending", 
    Requester_Name: string;
    Requester_MailId: string;
    Created: string;  
    Modified?: string;
    approvalLevels?: IApprovalLevel[];  
}


export interface IApprovalLevel {
    Id: number;
    RequestId: string; 
    Request_Level: string;
    FileURL: string;
    Assigned_UserName: string;
    Assigned_MailId: string;
    Level_Status: string;  // "L1 Pending", "L2 Pending", 
    Requester_Name: string;
    Requester_MailId: string;
    Approver_Name?: string;
    Approver_MailId?: string;
    Comments?: string;
}

export interface ICreateRequestParams {
    folderURL: string;
    requesterName: string;
    requesterEmail: string;
    fileName?: string;
}

export interface IApprovalAction {
    requestId: string;
    approvalLevel: 'L1' | 'L2' | 'L3';
    action: 'Approve' | 'Reject';
    approverName: string;
    approverEmail: string;
    comments?: string;
}