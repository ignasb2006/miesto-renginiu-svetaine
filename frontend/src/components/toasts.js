import Toast from 'react-bootstrap/Toast';
import ToastContainer from 'react-bootstrap/ToastContainer';

function Toasts({theme, showErrorToast, setShowErrorToast, showSuccessToast, setShowSuccessToast, errorToastMessage, successToastMessage}) {

    const toggleErrorToast = () => {setShowErrorToast(!showErrorToast)};
    const toggleSuccessToast = () => {setShowSuccessToast(!showSuccessToast)};

    return (
        <ToastContainer position='bottom-end' data-bs-theme={theme ? "dark" : "light"}>
            <Toast show={showErrorToast} onClose={toggleErrorToast}>
                <Toast.Header className='bg-danger'>
                    <strong className="me-auto">Klaida</strong>
                </Toast.Header>
                <Toast.Body className='text-light-emphasis'>{errorToastMessage}</Toast.Body>
            </Toast>
            <Toast show={showSuccessToast} onClose={toggleSuccessToast}>
                <Toast.Header className='bg-success'>
                    <strong className="me-auto">kasvyksta.lt</strong>
                </Toast.Header>
                <Toast.Body className='text-light-emphasis'>{successToastMessage}</Toast.Body>
            </Toast>
        </ToastContainer>
    );
}

export default Toasts;