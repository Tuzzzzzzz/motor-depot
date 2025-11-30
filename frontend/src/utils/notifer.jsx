import { message } from "antd";

const notifer = {
    success(messageText) {
        message.success(messageText);
    },
    error(title, error) {
        const data = error.response?.data;

        if (data?.status === "APP_ERROR") {
            message.error(
                <>
                    <p><strong>{`${title}:`}</strong></p>
                    <p>{`${error.response.data?.message}`}</p>
                </>
            );
        }
        
    }
}

export default notifer;