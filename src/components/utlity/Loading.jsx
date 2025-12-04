import { Spinner } from "react-bootstrap";
const Loading = () => {
  return (
    <div
      className="w-100 d-flex justify-content-center align-items-center"
      style={{ height: "100vh" }}
    >
      <Spinner
        animation="border"
        role="status"
        variant="primary"
        style={{ width: "4rem", height: "4rem" }}
      >
        <span className="visually-hidden">جاري التحميل...</span>
      </Spinner>
    </div>
  );
};

export default Loading;
