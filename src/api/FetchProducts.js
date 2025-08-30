import api from './axiosConfig';


const FetchProducts = async (query, logout) => {


    try {
        const response = await api.get(`product/search?name=${query}`);
        if(response.status === 200){
            console.log("Data received: ", response.data);
            return response.data;
        }
        else if(response.status === 401) {
            logout?.();
            console.log("FetchProducts successful timeout");
        }
    }
    catch (error) {
        console.log("Failed to fetch data., error");
        return null;
    }
};
export default FetchProducts;