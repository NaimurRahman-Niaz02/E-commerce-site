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

const Home = () => {
    return (
        <main>
            {/* <HomeHero></HomeHero> */}
            {/* <HomeCategory></HomeCategory> */}
            <HomeFlashDeal></HomeFlashDeal>
            <HomeNew></HomeNew>
            <HomeTopRated></HomeTopRated>
            <HomeRecommand></HomeRecommand>
            {/* <HomeBuildPC></HomeBuildPC> */}
            {/* <HomeEvents></HomeEvents> */}
            {/* <HomeAbout></HomeAbout> */}
            {/* <HomeBlogs></HomeBlogs> */}
            {/* <HomeReview></HomeReview> */}
            {/* <HomeNewsletter></HomeNewsletter> */}

           {/* =========================================================================
                4. QUICK CATEGORIES (BOXED CONTAINER)
                5. FLASH DEALS (BOXED CONTAINER)
                6. NEW ARRIVALS (BOXED CONTAINER)
                7. MERGED SECTION: BEST SELLERS & TOP RATED (BOXED CONTAINER)
                8. "BUILD YOUR PC" SIGNATURE CUSTOMIZER (BOXED CONTAINER)
                9. PROMOTIONAL EVENT BLOCKS (BOXED CONTAINER)
                10. RECOMMENDED FOR YOU (BOXED CONTAINER)
                11. MERGED SECTION: OFFICIAL PARTNERS & STORE GUARANTEES (BOXED CONTAINER)
                12. MERGED SECTION: BLOGS & HARDWARE KNOWLEDGE (BOXED CONTAINER)
                13. CUSTOMER REVIEWS & BUILDER COMMUNITY TRUST (BOXED CONTAINER)
                14. NEWSLETTER / DROP ALERTS (BOXED CONTAINER)
                ========================================================================= */}

        </main>
    );
};

export default Home;