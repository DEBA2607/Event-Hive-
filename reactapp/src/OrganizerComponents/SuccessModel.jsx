import React from "react";
const SuccessModel = ({ show, message, onOk }) => {
 if (!show) return null;
 return (
<>
<div className="modal fade show d-block" tabIndex="-1">
<div className="modal-dialog modal-dialog-centered">
<div className="modal-content">
<div className="modal-header">
<h5 className="modal-title">Success</h5>
</div>
<div className="modal-body text-center">
<p className="fw-bold text-success">{message}</p>
</div>
<div className="modal-footer justify-content-center">
<button className="btn btn-primary px-4" onClick={onOk}>
               OK
</button>
</div>
</div>
</div>
</div>
  
<div className="modal-backdrop fade show"></div>
</>
 );
};
export default SuccessModel;