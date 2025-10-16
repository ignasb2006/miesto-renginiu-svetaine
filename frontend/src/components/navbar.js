import Logo from "../logo.svg";
import DarkLogo from "../logo_dark.svg";
import DefaultPFP from "../Default_pfp.svg";


function Navbar({isLoggedIn, theme, changeTheme, setRegisterModal, setLoginModal, setPublishModal, logOut}) {

    function openRegisterModal(){
        setRegisterModal(true);
    }

    function openLoginModal(){
        setLoginModal(true);
    }

    function openPublishModal(){
        setPublishModal(true);
    }


    return (
        <nav class="navbar navbar-expand-lg bg-body" data-bs-theme={theme ? "dark" : "light"}>
            <div class="container-fluid">
                <span class="navbar-brand">
                    <img src={theme ? Logo : DarkLogo} alt="kasvyksta.lt" height="30"></img>
                </span>
                <div class="d-flex flex-row-reverse" id="navbarSupportedContent">
                    <div class="dropdown">
                        <a class="btn bg-transparent btn-outline-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false">
                            <img src={DefaultPFP} height="30"></img>
                        </a>

                        <ul class="dropdown-menu dropdown-menu-end">
                            {!isLoggedIn && <li><button onClick={openRegisterModal} class="dropdown-item">Registruotis</button></li>}
                            {!isLoggedIn && <li><button onClick={openLoginModal} class="dropdown-item">Prisijungti</button></li>}
                            {isLoggedIn && <li><button onClick={logOut} class="dropdown-item">Atsijungti</button></li>}
                            <li><hr class="dropdown-divider"></hr></li>
                            <li className="d-inline-block">
                                <p className="dropdown-item-text text-center fluid w-100 p-0 my-0 d-inline-block">Tamsos režimas</p>
                                <label class="switch ms-5 mt-1">
                                    <input id="theme-switcher" type="checkbox" defaultChecked={theme} onChange={e => changeTheme(e.target.checked)}></input>
                                    <span class="slider round"></span>
                                </label>
                            </li>
                            
                        </ul>
                    </div>
                    {isLoggedIn && <button type="button" onClick={openPublishModal} class="btn btn-success">Paskelbk Renginį</button>}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;