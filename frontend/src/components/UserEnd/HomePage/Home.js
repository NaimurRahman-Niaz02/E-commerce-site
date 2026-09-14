import React from 'react';
import './home.css'

import HomeHero from './HomeHero/HomeHero';
import HomeCategory from './HomeCategory/HomeCategory';
import HomeFlashDeal from './HomeFlashDeal/HomeFlashDeal';
import HomeTopRated from './HomeTopRated/HomeTopRated';
import HomeBuildPC from './HomeBuildPC/HomeBuildPC';
import HomeEvents from './HomeEvents/HomeEvents';
import HomeRecommand from './HomeRecommand/HomeRecommand';
import HomeAbout from './HomeAbout/HomeAbout';
import HomeBlogs from './HomeBlogs/HomeBlogs';
import HomeReview from './HomeReview/HomeReview';
import HomeNewsletter from './HomeNewsletter/HomeNewsletter';
import HomeNew from './HomeNew/HomeNew';
import HomeProductsList from './HomeProductsList/HomeProductsList';

const Home = () => {
    return (
        <main>
            {/* <HomeHero></HomeHero> */}
            {/* <HomeCategory></HomeCategory> */}
            {/* <HomeFlashDeal></HomeFlashDeal> */}
            {/* <HomeNew></HomeNew> */}
            {/* <HomeTopRated></HomeTopRated> */}
            <HomeProductsList></HomeProductsList>
            {/* <HomeRecommand></HomeRecommand> */}
            {/* <HomeBuildPC></HomeBuildPC> */}
            {/* <HomeEvents></HomeEvents> */}
            <HomeBlogs></HomeBlogs>
            <HomeAbout></HomeAbout>
            <HomeNewsletter></HomeNewsletter>

        </main>
    );
};

export default Home;