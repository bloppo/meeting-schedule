import {Route, Routes} from "react-router-dom";
import App from "./App.tsx";
import PageNotFound from "./PageNotFound.tsx";
//import ProtectedRoute from "./Helpers/ProtectedRoute.tsx";
import Login from "./Login.tsx";
import TermsOfService from "./TermsOfService";

// import Home from "./Home.tsx";
// import About from "./About.tsx";
// import ListToDoCards from "./ListToDoCards.tsx";
// import AddTodo from "./AddTodo.tsx";

const MyRoutes = () => {

//    const isAuthenticated = useAppState((state) => state.isAuthenticated);

    return (
        <Routes>
            <Route path="/" element={<App/>}>
                <Route index element={<div>Welcome to Meeting Schedule!</div>} />
                <Route path="login" element={<Login/>} />
                <Route path="terms" element={<TermsOfService/>} />
                <Route path="*" element={<PageNotFound/>}/>
            </Route>
        </Routes>
    )
}

    export default MyRoutes;
