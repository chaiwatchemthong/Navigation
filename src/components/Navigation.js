import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaWindowClose } from "react-icons/fa";
import "./Navigation.css";
import MenuData from "../data/MenuData";


const Navigation = () => {

    const [showMenu, setShowMenu] = useState(false);


    const toggleMenu = () => {
        setShowMenu(!showMenu);
    };


    return (

        <aside>


            {/* ปุ่มเปิดเมนู */}
            <div className="navbar">

                <div className="navbar-toggle">

                    <div 
                        className="navbar-menu"
                        onClick={toggleMenu}
                    >
                        <FaBars />
                    </div>

                </div>

            </div>



            {/* เมนู */}
            <nav 
                className={
                    showMenu 
                    ? "nav-menu active" 
                    : "nav-menu"
                }
            >


                <ul className="nav-menu-item">


                    {/* ปุ่มปิด */}
                    <li className="navbar-toggle">

                        <div
                            className="navbar-menu"
                            onClick={toggleMenu}
                        >

                            <FaWindowClose />

                        </div>

                    </li>



                    {
                        MenuData.map((menu,index)=>{

                            return (

                                <li 
                                    key={index}
                                    className="menu-text"
                                    onClick={toggleMenu}
                                >

                                    <Link to={menu.path}>

                                        {menu.icon}

                                        <span>
                                            {menu.title}
                                        </span>

                                    </Link>


                                </li>

                            )

                        })
                    }


                </ul>


            </nav>


        </aside>

    )

}


export default Navigation;