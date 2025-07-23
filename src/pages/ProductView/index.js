
import React, { useContext } from 'react';
import { Rating } from '@mui/material';
import { useState } from "react";
import { Button } from '@mui/material';
import { useParams } from 'react-router';
import { useEffect } from 'react';
import Box from '@mui/material/Box';
import _Swiper from '../../components/Swiper';
import axios from 'axios';
import Sidebar from '../../components/Sidebar';
import { Mycontext } from '../../App';

const ProductView = () => {

    const context = useContext(Mycontext);
    console.log('ProductView');
    const { id } = useParams();
    const [Btn1, setBtn1] = useState(0);
    const [product, setProduct] = useState({});
    const [reviews, setReviews] = useState([]);
    const GetProduct = async () => {

        try {
            const response = await axios.get(`http://localhost:5000/products/${id}`);
            setProduct(response?.data?.product);
        } catch (error) {
            console.log("Error in getting product", error);
        }
    }

    const GetReviews = async () => {
        try {
            const response = await axios.get(`http://localhost:5000/review/${id}`);
            setReviews(response?.data?.reviews);
        } catch (error) {
            console.log("Error in getting reviews", error);
        }
    }

    function handleRender() {
        if (Btn1 === 0)
            return <p>{product?.description}</p>

        if (Btn1 === 1)
            return <table
                style={{
                    border: '1px solid black',
                    width: '100%',
                }}
            >
                <tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Stand Up</td>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px' }}>35″L x 24″W x 37-45″H(front to back wheel)</td>
                </tr>
                <tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Stand Up</td>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px' }}>35″L x 24″W x 37-45″H(front to back wheel)</td>
                </tr><tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Stand Up</td>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px' }}>35″L x 24″W x 37-45″H(front to back wheel)</td>
                </tr><tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Stand Up</td>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px' }}>35″L x 24″W x 37-45″H(front to back wheel)</td>
                </tr><tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Stand Up</td>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px' }}>35″L x 24″W x 37-45″H(front to back wheel)</td>
                </tr><tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Stand Up</td>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px' }}>35″L x 24″W x 37-45″H(front to back wheel)</td>
                </tr><tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Stand Up</td>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px' }}>35″L x 24″W x 37-45″H(front to back wheel)</td>
                </tr><tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Stand Up</td>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px' }}>35″L x 24″W x 37-45″H(front to back wheel)</td>
                </tr><tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Stand Up</td>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px' }}>35″L x 24″W x 37-45″H(front to back wheel)</td>
                </tr><tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Stand Up</td>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px' }}>35″L x 24″W x 37-45″H(front to back wheel)</td>
                </tr><tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Stand Up</td>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px' }}>35″L x 24″W x 37-45″H(front to back wheel)</td>
                </tr><tr>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px', fontWeight: 'bold' }}>Stand Up</td>
                    <td style={{ border: '1px solid black', width: '50%', padding: '15px 10px' }}>35″L x 24″W x 37-45″H(front to back wheel)</td>
                </tr>

            </table>

        if (Btn1 === 2)
            return <div className='w-[100%%] flex flex-col justify-start items-start gap-5'>

                <h3 className='font-semibold text-[20px]'>Customer questions & answers</h3>
                {
                    [...reviews]?.reverse()?.map((r, index) => {
                        return <div key={index} className='w-full md:w-1/2 flex items-start justify-between bg-white text-black p-2 rounded-[10px]'>
                            <ul>
                                <li>{r?.userName}</li>
                                <li>{r?.date?.substr(0, 10)}</li>
                                <li>{r?.review}</li>
                            </ul>
                            <Rating
                                value={r?.rating}
                                precision={0.5}
                            />
                        </div>
                    })
                }
            </div>;
    }

    useEffect(() => {
        GetProduct();
        GetReviews();
    }, [id])

    return (

        <div className="flex w-full body_ mt-[60px]">

            <Sidebar />

            <div className={`${context.toggle === true ? 'active' : 'notactive'} md:w-[78%] bg-gray-200  ml-[20%] main-content p-4 flex flex-col overflow-hidden`}>
                <div className='relative top-[50px]  py-4 space shadow'>
                    <div>
                        <h1 className='font-bold text-[25px]'>{product?.name}</h1>
                        <div className='flex gap-5'>
                            <span>Brands: {product?.brand}</span>
                            <Rating
                                value={Number(product?.rating)}
                                precision={0.5}
                            />
                        </div>
                    </div>
                    <hr className='mt-5 mb-5' />
                    <div className='flex justify-between items-start flex-wrap md:flex-nowrap  gap-8'>
                        <div className='relative w-full md:w-5/12 mb-[10px] md:mb-[150px]'>

                            <_Swiper product={product}></_Swiper>

                        </div>
                        <div className='w-full  md:w-7/12 flex flex-col items-start gap-5 '>

                            <div className='flex gap-5 items-center'>
                                <span><del>Rs{product?.oldPrice}</del></span>
                                <span className='ml-4 text-red-800 font-bold'>Rs{product?.price}</span>
                                <Button
                                    sx={{
                                        backgroundColor: '#90EE90',
                                        color: 'black',
                                        paddingX: {
                                            xs: '2px',
                                            sm: '10px',
                                            lg: '25px',
                                        },
                                        textTransform: 'none',
                                        fontWeight: 'bold',
                                        borderRadius: '20px'
                                    }}

                                >{product?.discount}% off</Button>
                            </div>
                            <span className="bg-[#90EE90] text-green-600 font-bold flex justify-center items-center w-[200px] rounded-[20px] p-[5px]">
                                IN STOCK
                            </span>

                            <p>
                                {product?.description}
                            </p>


                            <div className='flex gap-3 flex-wrap lg:flex-nowrap items-center'>{
                                product?.RAM?.map((ram, index) => {

                                    return (
                                        <div key={index} className={` hover:cursor-pointer  border-[1px] border-blue-800 px-2 py-[2px] font-semibold rounded-full`}>{ram}</div>
                                    )
                                })}
                            </div>

                            <div className='flex gap-3 flex-wrap lg:flex-nowrap items-center'>{
                                product?.weight?.map((w, index) => {

                                    return (
                                        <div key={index} className={` hover:cursor-pointer  border-[1px] border-blue-800  px-2 py-[2px] font-semibold rounded-full`}>{w}</div>
                                    )
                                })}
                            </div>

                            <div className='flex gap-3 flex-wrap lg:flex-nowrap items-center'>{
                                product?.size?.map((s, index) => {

                                    return (
                                        <div key={index} className={`hover:cursor-pointer  border-[1px] border-blue-800 px-2 py-[2px] font-semibold rounded-full`}>{s}</div>
                                    )
                                })}
                            </div>


                        </div>
                    </div>

                    <div className='bg-[#f7f2ff] info mt-12 mb-12 p-10 rounded-[20px] border-2'>
                        <div className='flex items-center gap-5 mb-10'>
                            <Box className="hidden md:block">
                                <Button
                                    onClick={() => {
                                        setBtn1(0);
                                    }}
                                    className={`${Btn1 === 0 ? 'active' : ''} `}
                                    style={{
                                        color: 'black',
                                        fontWeight: 'bold',
                                        borderRadius: '50px',
                                        paddingLeft: '40px',
                                        paddingRight: '40px',
                                        border: '1px solid black'
                                    }}>Description</Button>
                            </Box>
                            <Box className='hidden md:block'>
                                <Button
                                    className={`${Btn1 === 1 ? 'active' : ''} hidden md:block`}
                                    onClick={() => {
                                        setBtn1(1);
                                    }}
                                    style={{
                                        color: 'black',
                                        fontWeight: 'bold',
                                        borderRadius: '50px',
                                        paddingLeft: '40px',
                                        paddingRight: '40px',
                                        border: '1px solid black'
                                    }}>Additional Info</Button>
                            </Box>
                            <Button
                                className={`${Btn1 === 2 ? 'active' : ''}`}
                                onClick={() => {
                                    setBtn1(2);
                                }}
                                style={{
                                    color: 'black',
                                    fontWeight: 'bold',
                                    borderRadius: '50px',
                                    paddingLeft: '40px',
                                    paddingRight: '40px',
                                    border: '1px solid black'
                                }}>Reviews (1)</Button>
                        </div>
                        {
                            handleRender()
                        }
                    </div>
                </div>
            </div>
        </div>

    )
}

export default ProductView;

/*
<div className='relative top-[50px] py-4 space shadow'>
            <div>
                <h1 className='font-bold text-[25px]'>{product?.name}</h1>
                <div className='flex gap-5'>
                    <span>Brands: {product?.brand}</span>
                    <Rating
                        value={Number(product?.rating)}
                        precision={0.5}
                    />
                </div>
            </div>
            <hr className='mt-5 mb-5' />
            <div className='flex justify-between items-start flex-wrap md:flex-nowrap  gap-8'>
                <div className='relative w-full md:w-5/12 mb-[10px] md:mb-[150px]'>

                    <_Swiper product={product}></_Swiper>

                </div>
                <div className='w-full  md:w-7/12 flex flex-col items-start gap-5 '>

                    <div className='flex gap-5 items-center'>
                        <span><del>Rs{product?.oldPrice}</del></span>
                        <span className='ml-4 text-red-800 font-bold'>Rs{product?.price}</span>
                        <Button
                            sx={{
                                backgroundColor: '#90EE90',
                                color: 'black',
                                paddingX: {
                                    xs: '2px',
                                    sm: '10px',
                                    lg: '25px',
                                },
                                textTransform: 'none',
                                fontWeight: 'bold',
                                borderRadius: '20px'
                            }}

                        >{product?.discount}% off</Button>
                    </div>
                    <span className="bg-[#90EE90] text-green-600 font-bold flex justify-center items-center w-[200px] rounded-[20px] p-[5px]">
                        IN STOCK
                    </span>

                    <p>
                        {product?.description}
                    </p>


                    <div className='flex gap-3 flex-wrap lg:flex-nowrap items-center'>{
                        product?.RAM?.map((ram, index) => {

                            return (
                                <div key={index} className={` hover:cursor-pointer  border-[1px] border-blue-800 px-2 py-[2px] font-semibold rounded-full`}>{ram}</div>
                            )
                        })}
                    </div>

                    <div className='flex gap-3 flex-wrap lg:flex-nowrap items-center'>{
                        product?.weight?.map((w, index) => {

                            return (
                                <div key={index} className={` hover:cursor-pointer  border-[1px] border-blue-800  px-2 py-[2px] font-semibold rounded-full`}>{w}</div>
                            )
                        })}
                    </div>

                    <div className='flex gap-3 flex-wrap lg:flex-nowrap items-center'>{
                        product?.size?.map((s, index) => {

                            return (
                                <div key={index} className={`hover:cursor-pointer  border-[1px] border-blue-800 px-2 py-[2px] font-semibold rounded-full`}>{s}</div>
                            )
                        })}
                    </div>


                </div>
            </div>

            <div className='bg-[#f7f2ff] info mt-12 p-10 rounded-[20px] border-2'>
                <div className='flex items-center gap-5 mb-10'>
                    <Box className="hidden md:block">
                        <Button
                            onClick={() => {
                                setBtn1(0);
                            }}
                            className={`${Btn1 === 0 ? 'active' : ''} `}
                            style={{
                                color: 'black',
                                fontWeight: 'bold',
                                borderRadius: '50px',
                                paddingLeft: '40px',
                                paddingRight: '40px',
                                border: '1px solid black'
                            }}>Description</Button>
                    </Box>
                    <Box className='hidden md:block'>
                        <Button
                            className={`${Btn1 === 1 ? 'active' : ''} hidden md:block`}
                            onClick={() => {
                                setBtn1(1);
                            }}
                            style={{
                                color: 'black',
                                fontWeight: 'bold',
                                borderRadius: '50px',
                                paddingLeft: '40px',
                                paddingRight: '40px',
                                border: '1px solid black'
                            }}>Additional Info</Button>
                    </Box>
                    <Button
                        className={`${Btn1 === 2 ? 'active' : ''}`}
                        onClick={() => {
                            setBtn1(2);
                        }}
                        style={{
                            color: 'black',
                            fontWeight: 'bold',
                            borderRadius: '50px',
                            paddingLeft: '40px',
                            paddingRight: '40px',
                            border: '1px solid black'
                        }}>Reviews (1)</Button>
                </div>
                {
                    handleRender()
                }
            </div>
        </div> */