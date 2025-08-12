
import { MdMenuOpen } from "react-icons/md";
import Searchbox from "../Searchbox";
import { MdOutlineLightMode } from "react-icons/md";
import { FiShoppingCart } from "react-icons/fi";
import { MdOutlineEmail } from "react-icons/md";
import { IoIosNotificationsOutline } from "react-icons/io";
import { Button } from '@mui/material';
import Scroll from "../Scroll";
import { useContext, useState, useEffect } from "react";
import { Mycontext } from "../../App";
import { FaBars } from "react-icons/fa6";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import * as React from 'react';
import { FaUserPlus } from "react-icons/fa";
import { RiLockPasswordFill } from "react-icons/ri";
import { MdOutlineLogout } from "react-icons/md";
import { Link } from "react-router-dom";
import { create, get } from "../../RestApi";

const Header = () => {

    const context = useContext(Mycontext);
    const [isopen, setisopen] = useState(false);
    const [anchorEl, setAnchorEl] = React.useState(null);
    const [user, setUser] = useState({});
    const [isLogin, setIsLogin] = useState(false);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };


    const getUserProfile = async () => {
        try {

            const response = await get(`${process.env.REACT_APP_SERVER_URL}/users/profile`);

            if (response?.data?.isLogin) {
                setUser(response?.data?.user);
                setIsLogin(response?.data?.isLogin);

            }
        } catch (error) {
            console.log('Erron in getting user profile', error);
        }
    }

    const Logout = async () => {
        try {
            const response = await create(`${process.env.REACT_APP_SERVER_URL}/auth/logout`, {});

            if (response?.data?.success) {
                setIsLogin(false);
                setUser(null)
            }
            context.setalertBox({
                open: true,
                color: 'success',
                msg: response?.data?.msg
            })
        } catch (error) {
            console.log('Error in logout', error?.response?.data?.msg);
            context.setalertBox({
                open: true,
                color: 'error',
                msg: error?.response?.data?.msg
            })
        }
    }

    useEffect(() => {
        getUserProfile();
    }, [])

    return (
        <div className={`${context?.light ? 'light' : 'dark'} fixed w-full top-0 z-50 shadow bg-white`}>
            <div className="flex flex-wrap items-center justify-between h-auto px-4 sm:px-6 md:px-8">

                {/* Logo Section */}
                <div className="flex items-center gap-2 w-1/2 sm:w-auto">
                    <img
                        className="h-8 sm:h-10"
                        src="https://static.vecteezy.com/system/resources/previews/016/471/452/original/abstract-modern-ecommerce-logo-ecommerce-logo-design-shop-logo-design-template-creative-ecommerce-logo-vector.jpg"
                        alt="logo"
                    />
                    <span className="font-bold text-lg sm:text-2xl">ECOMMERCE</span>
                </div>

                {/* Search + Menu */}
                <div className="flex items-center gap-3 w-1/2 sm:w-auto justify-end sm:justify-start">
                    <Button className="btn sm:hidden" onClick={() => context?.settoggle(!context?.toggle)}>
                        {context?.toggle === false ? <MdMenuOpen /> : <FaBars className="text-sm" />}
                    </Button>
                    <div className="hidden sm:block">
                        <Searchbox />
                    </div>
                </div>

                {/* Right side icons + profile */}
                <div className="flex items-center gap-3 ml-auto">
                    {/* Theme Toggle */}
                    <Button className="btn" onClick={() => context?.setlight(!context?.light)}>
                        <MdOutlineLightMode />
                    </Button>

                    {/* Cart */}
                    <Button className="btn">
                        <FiShoppingCart />
                    </Button>

                    {/* Email */}
                    <Button className="btn">
                        <MdOutlineEmail />
                    </Button>

                    {/* Notification */}
                    <Button
                        className="btn relative"
                        onClick={() => setisopen(!isopen)}
                    >
                        <IoIosNotificationsOutline />
                        {isopen && <Scroll />}
                    </Button>

                    {/* Profile or Sign In */}
                    {isLogin ? (
                        <div>
                            <Button
                                id="demo-positioned-button"
                                aria-controls={open ? 'demo-positioned-menu' : undefined}
                                aria-haspopup="true"
                                aria-expanded={open ? 'true' : undefined}
                                onClick={handleClick}
                                className="flex items-center gap-2"
                            >
                                <div className="h-10 w-10 flex justify-center items-center rounded-full border-2 border-blue-800 capitalize">
                                    {user?.name?.substr(0, 2)}
                                </div>
                                <div className="hidden sm:flex flex-col gap-0 items-start leading-tight">
                                    <span className="font-semibold text-black">{user?.name}</span>
                                    <span className="text-black text-sm">{user?.email}</span>
                                </div>
                            </Button>

                            <Menu
                                id="demo-positioned-menu"
                                anchorEl={anchorEl}
                                open={open}
                                onClose={handleClose}
                                anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
                                transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                                style={{ top: '45px' }}
                            >

                                <MenuItem onClick={handleClose} className="gap-2">
                                    <FaUserPlus className="text-lg opacity-70" /> My Account
                                </MenuItem>

                                <Link to='/orders'>
                                    <MenuItem onClick={handleClose} className="gap-2">
                                        <RiLockPasswordFill className="text-lg opacity-70" />ALL Orders
                                    </MenuItem>
                                </Link>
                                <MenuItem
                                    onClick={() => {
                                        handleClose();
                                        Logout();
                                    }}
                                    className="gap-2"
                                >
                                    <MdOutlineLogout className="text-lg opacity-70" /> Logout
                                </MenuItem>
                            </Menu>
                        </div>
                    ) : (
                        <Link to="/login">
                            <Button sx={{
                                backgroundColor: '#2563eb', // blue-600
                                color: 'white',
                                fontWeight: 'bold',
                                fontSize: { xs: '0.875rem', sm: '1rem' }, // text-sm -> text-base
                                px: 3,
                                py: 1,
                                borderRadius: '6px',
                                '&:hover': {
                                    backgroundColor: '#1d4ed8', // hover:bg-blue-700
                                },
                                transition: 'all 0.2s',
                            }} >
                                Sign In
                            </Button>

                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}
    export default Header;

    /*
    return (
        <div className={`${context?.light === true ? 'light' : 'dark'} fixed ptr w-full top-[0px] z-50`}>
            <div className="flex header items-center h-[60px]">
                <div className="md:w-2/12 hotash max-w-2/12 flex justify-center items-center font-bold text-[25px]">
                    <div className="flex justify-center items-center">
                        <img className="h-10" src="https://static.vecteezy.com/system/resources/previews/016/471/452/original/abstract-modern-ecommerce-logo-ecommerce-logo-design-shop-logo-design-template-creative-ecommerce-logo-vector.jpg" />
                        <span className="ml-2">ECOMMERCE</span>
                    </div>
                </div>
                <div className="md:w-3/12 max-w-3/12 searchbox flex justify-end items-center gap-5">
                    <Button className="btn" onClick={() => context?.settoggle(!context?.toggle)}>
                        {
                            context?.toggle === false ? <MdMenuOpen /> : <FaBars style={{ fontSize: '15px' }} />
                        }

                    </Button>
                    <Searchbox />
                </div>
                <div className="md:w-7/12 max-w-7/12 flex gap-5 justify-end items-center pr-10">
                    <Button className="btn" onClick={() => {
                        context?.setlight(!context?.light);
                    }}>
                        <MdOutlineLightMode />
                    </Button>
                    <Button className="btn">
                        <FiShoppingCart />
                    </Button>
                    <Button className="btn">
                        <MdOutlineEmail />
                    </Button>
                    <Button className="btn relative" onClick={() => {
                        setisopen(!isopen);
                    }}
                        onClose={
                            () => {
                                setisopen(false);
                            }
                        }
                    >
                        <IoIosNotificationsOutline />
                        {
                            isopen && <Scroll />
                        }

                    </Button>

                    {isLogin === true ?
                        <div>
                            <Button
                                id="demo-positioned-button"
                                aria-controls={open ? 'demo-positioned-menu' : undefined}
                                aria-haspopup="true"
                                aria-expanded={open ? 'true' : undefined}
                                onClick={handleClick}
                                style={{
                                    width: 'auto',
                                    position: 'relative'
                                }}
                            >
                                <div className="h-10 w-10 flex justify-center items-center rounded-full border-2 border-blue-800 capitalize ">{user?.name?.substr(0, 2)}</div>
                                <div className="flex flex-col gap-0 items-start  leading-tight ml-2">
                                    <span className="font-semibold text-black normal-case">{user?.name}</span>
                                    <span className="text-black normal-case">{user?.email}</span>
                                </div>
                            </Button>
                            <Menu
                                id="demo-positioned-menu"
                                aria-labelledby="demo-positioned-button"
                                anchorEl={anchorEl}
                                open={open}
                                onClose={handleClose}
                                anchorOrigin={{
                                    vertical: 'top',
                                    horizontal: 'left',
                                }}
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'left',
                                }}
                                style={{
                                    top: '45px'
                                }}
                            >
                                <MenuItem onClick={handleClose} style={{ gap: '10px' }}><FaUserPlus style={{ fontSize: '20px', opacity: '0.7' }} /> My Account</MenuItem>
                                <MenuItem onClick={handleClose} style={{ gap: '10px' }}><RiLockPasswordFill style={{ fontSize: '20px', opacity: '0.7' }} />Reset Password</MenuItem>
                                <MenuItem onClick=
                                    {() => {
                                        handleClose();
                                        Logout();
                                    }}
                                    style={{ gap: '10px' }}><MdOutlineLogout style={{ fontSize: '20px', opacity: '0.7' }} />Logout</MenuItem>
                            </Menu>
                        </div>
                        : <Link to='/login'><Button style={{ textTransform: 'none', backgroundColor: 'blue', color: 'white', fontWeight: 'bold' }}>Sign In</Button></Link>
                    }


                </div>
            </div>
        </div>
    )*/

