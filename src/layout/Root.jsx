import { Outlet } from 'react-router';
import Header from "../components/Header/Header";
const Root = () => {
    return (
        <div className="container mx-auto">
            <Header></Header>
            <Outlet></Outlet>
        </div>
    );
};

export default Root;