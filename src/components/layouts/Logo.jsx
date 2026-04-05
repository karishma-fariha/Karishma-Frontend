import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Logo = () => {
    return (
        <Link href={"/"} className='flex items-center gap-2'>
            <Image alt='logo' src={"/assets/Vector (1).png"} width={30} height={31}></Image>
            <Image alt='title' src={"/assets/PPA.png"} height={21} width={38}></Image>
        </Link>
    );
};

export default Logo;