
// =============================================
// AIDEN'S CHRISTMAS
// A SOUL SOCIETY SPECIAL DELIVERY
//
// MASTER JAVASCRIPT
// ALL FIVE STAGES
// =============================================

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    // =========================================
    // 1. SCREEN CONNECTIONS
    // =========================================

    const screenOne =
        document.getElementById("screen-one");

    const screenTwo =
        document.getElementById("screen-two");

    const screenThree =
        document.getElementById("screen-three");

    const screenFour =
        document.getElementById("screen-four");

    const screenFive =
        document.getElementById("screen-five");


    const screens = [

        screenOne,
        screenTwo,
        screenThree,
        screenFour,
        screenFive

    ];


    // =========================================
    // 2. STAGE ONE CONNECTIONS
    // =========================================

    const envelope =
        document.getElementById("envelope");

    const waxSeal =
        document.getElementById("wax-seal");

    const instruction =
        document.getElementById("instruction");

    const sealLightning =
        document.getElementById("seal-lightning");

    const ambientPetals =
        document.getElementById("petals");

    const sealParticles =
        document.getElementById("seal-particles");


    // =========================================
    // 3. STAGE TWO CONNECTIONS
    // =========================================

    const christmasPetals =
        document.getElementById("christmas-petals");

    const christmasParticles =
        document.getElementById("christmas-particles");

    const christmasNavigation =
        document.querySelector(
            ".christmas-navigation"
        );

    const christmasContinue =
        document.getElementById("continue-button");


    // =========================================
    // 4. STAGE THREE CONNECTIONS
    // =========================================

    const fanButton =
        document.getElementById("fan-button");

    const katanaButton =
        document.getElementById("katana-button");

    const fanPanel =
        document.querySelector(".fan-panel");

    const katanaPanel =
        document.querySelector(".katana-panel");

    const fanParticles =
        document.getElementById("fan-particles");

    const katanaParticles =
        document.getElementById("katana-particles");

    const weaponsContinue =
        document.getElementById("weapons-continue");


    // =========================================
    // 5. STAGE FOUR CONNECTIONS
    // =========================================

    const rewardPetals =
        document.getElementById("reward-petals");

    const rewardParticles =
        document.getElementById("reward-particles");

    const rewardContinue =
        document.getElementById("reward-continue");


    // =========================================
    // 6. SHARED BACKGROUND CONNECTION
    // =========================================

    const backgroundEffects =
        document.querySelector(".background-effects");


    // =========================================
    // 7. PROJECT SETTINGS
    // =========================================

    let currentStage = 1;

    let isTransitioning = false;

    let isOpening = false;

    let navigationTimer = null;

    let fanAnimationTimer = null;

    let katanaAnimationTimer = null;


    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );


    // =========================================
    // 8. CHECK REQUIRED ELEMENTS
    // =========================================

    const requiredElements = {

        screenOne,
        screenTwo,
        screenThree,
        screenFour,
        screenFive,

        envelope,
        waxSeal,
        instruction,
        sealLightning,
        ambientPetals,
        sealParticles,

        christmasPetals,
        christmasParticles,
        christmasNavigation,
        christmasContinue,

        fanButton,
        katanaButton,
        fanPanel,
        katanaPanel,
        fanParticles,
        katanaParticles,
        weaponsContinue,

        rewardPetals,
        rewardParticles,
        rewardContinue,

        backgroundEffects

    };


    const missingElements =
        Object.entries(requiredElements)
            .filter(([name, element]) => !element)
            .map(([name]) => name);


    if (missingElements.length > 0) {

        console.error(
            "Christmas card: Missing HTML elements:",
            missingElements
        );

        return;

    }


    // =========================================
    // 9. HELPER FUNCTIONS
    // =========================================

    function randomNumber(min, max) {

        return Math.random() *
            (max - min) + min;

    }


    function clearContainer(container) {

        if (container) {

            container.replaceChildren();

        }

    }


    function clearNavigationTimer() {

        if (navigationTimer !== null) {

            clearTimeout(navigationTimer);

            navigationTimer = null;

        }

    }


    function restartAnimation(element, className) {

        if (!element) return;

        element.classList.remove(className);

        void element.offsetWidth;

        element.classList.add(className);

    }


    function scrollToTop() {

        window.scrollTo({

            top: 0,

            left: 0,

            behavior: "instant"

        });

    }


    function wait(milliseconds) {

        return new Promise(resolve => {

            setTimeout(resolve, milliseconds);

        });

    }


    // =========================================
    // 10. SHARED SCREEN MANAGEMENT
    // =========================================

    function hideScreen(screen) {

        screen.hidden = true;

        screen.classList.remove(

            "active",
            "reveal",
            "fade-in",
            "fade-out"

        );

    }


    function showScreen(screen) {

        screens.forEach(otherScreen => {

            if (otherScreen !== screen) {

                hideScreen(otherScreen);

            }

        });


        screen.classList.remove(

            "reveal",
            "fade-in",
            "fade-out"

        );


        screen.hidden = false;

        screen.classList.add("active");

        scrollToTop();

        void screen.offsetWidth;

        screen.classList.add("reveal");

    }


    // =========================================
    // 11. SHARED BACKGROUND MANAGEMENT
    // =========================================

    function updateBackground(stage) {

        // Stages 1, 2 and 3 use
        // the shared spiritual background.

        if (stage <= 3) {

            backgroundEffects.hidden = false;

            backgroundEffects.style.display = "";

            createAmbientPetals();

        }


        // Stage 4 has its own softer effects.
        // Stage 5 uses only the original artwork.

        else {

            backgroundEffects.hidden = true;

            backgroundEffects.style.display = "none";

            clearContainer(ambientPetals);

        }

    }


    // =========================================
    // 12. AMBIENT SAKURA PETALS
    // =========================================

    function createAmbientPetals() {

        clearContainer(ambientPetals);

        if (reducedMotion.matches) return;


        for (let i = 0; i < 20; i++) {

            const petal =
                document.createElement("span");

            petal.className = "petal";


            petal.style.left =
                `${randomNumber(0, 42)}%`;


            petal.style.setProperty(

                "--size",

                `${randomNumber(7, 18)}px`

            );


            petal.style.setProperty(

                "--duration",

                `${randomNumber(7, 14)}s`

            );


            petal.style.setProperty(

                "--delay",

                `${randomNumber(-14, 0)}s`

            );


            petal.style.setProperty(

                "--drift",

                `${randomNumber(-25, 65)}px`

            );


            ambientPetals.appendChild(petal);

        }

    }


    // =========================================
    // STAGE 1
    // THE SPECIAL DELIVERY
    // =========================================


    // =========================================
    // 13. WAX SEAL SPIRITUAL PARTICLES
    // =========================================

    function createSealParticles() {

        clearContainer(sealParticles);

        if (reducedMotion.matches) return;


        for (let i = 0; i < 36; i++) {

            const particle =
                document.createElement("span");

            particle.className = "spirit-particle";


            const angle =
                Math.random() * Math.PI * 2;

            const distance =
                randomNumber(35, 160);


            const x =
                Math.cos(angle) * distance;

            const y =
                Math.sin(angle) * distance;


            particle.style.setProperty(

                "--x",

                `${x}px`

            );


            particle.style.setProperty(

                "--y",

                `${y}px`

            );


            particle.style.setProperty(

                "--size",

                `${randomNumber(3, 8)}px`

            );


            particle.style.setProperty(

                "--duration",

                `${randomNumber(0.6, 1.2)}s`

            );


            sealParticles.appendChild(particle);

        }


        setTimeout(() => {

            clearContainer(sealParticles);

        }, 1300);

    }


    // =========================================
    // 14. OPEN THE ENVELOPE
    // =========================================

    async function openEnvelope() {

        if (

            isOpening ||

            isTransitioning ||

            currentStage !== 1

        ) return;


        isOpening = true;

        waxSeal.disabled = true;

        envelope.classList.add("releasing");


        instruction.textContent =
            "Releasing spiritual energy...";


        // Reduced motion version

        if (reducedMotion.matches) {

            waxSeal.style.opacity = "0";

            envelope.classList.add("open");

            await transitionToStage(2, 0);

            return;

        }


        // Lightning strikes the seal.

        restartAnimation(

            sealLightning,

            "strike"

        );


        // Wax seal breaks into particles.

        await wait(250);


        waxSeal.classList.add("breaking");

        createSealParticles();


        // Envelope flap opens.

        await wait(950);


        envelope.classList.add("open");

        instruction.textContent =
            "Your delivery has been unsealed.";


        // Allow the opening animation to finish.

        await wait(1300);


        // Fade into Stage 2.

        await transitionToStage(2, 900);

    }


    // =========================================
    // STAGE 2
    // MERRY CHRISTMAS TO YOU, AIDEN
    // =========================================


    // =========================================
    // 15. CHRISTMAS SAKURA PETALS
    // =========================================

    function createChristmasPetals() {

        clearContainer(christmasPetals);

        if (reducedMotion.matches) return;


        for (let i = 0; i < 14; i++) {

            const petal =
                document.createElement("span");

            petal.className =
                "christmas-petal";


            petal.style.left =
                `${randomNumber(0, 43)}%`;


            petal.style.setProperty(

                "--size",

                `${randomNumber(7, 19)}px`

            );


            petal.style.setProperty(

                "--duration",

                `${randomNumber(6, 13)}s`

            );


            petal.style.setProperty(

                "--delay",

                `${randomNumber(-12, 0)}s`

            );


            petal.style.setProperty(

                "--drift",

                `${randomNumber(-25, 65)}px`

            );


            christmasPetals.appendChild(petal);

        }

    }


    // =========================================
    // 16. CHRISTMAS SPIRITUAL PARTICLES
    // =========================================

    function createChristmasParticles() {

        clearContainer(christmasParticles);

        if (reducedMotion.matches) return;


        for (let i = 0; i < 24; i++) {

            const particle =
                document.createElement("span");

            particle.className =
                "christmas-spirit";


            const purpleSide = i < 12;


            particle.style.left = purpleSide

                ? `${randomNumber(0, 45)}%`

                : `${randomNumber(55, 100)}%`;


            particle.style.setProperty(

                "--particle-color",

                purpleSide

                    ? "#ed9bff"

                    : "#65baff"

            );


            particle.style.setProperty(

                "--size",

                `${randomNumber(2, 6)}px`

            );


            particle.style.setProperty(

                "--duration",

                `${randomNumber(6, 12)}s`

            );


            particle.style.setProperty(

                "--delay",

                `${randomNumber(-12, 0)}s`

            );


            christmasParticles.appendChild(

                particle

            );

        }

    }


    // =========================================
    // 17. BEGIN CHRISTMAS REVEAL
    // =========================================

    function enterStageTwo() {

        clearNavigationTimer();


        christmasContinue.disabled = true;

        christmasNavigation.classList.remove(

            "ready"

        );


        createChristmasPetals();

        createChristmasParticles();


        const revealDuration =
            reducedMotion.matches ? 0 : 5200;


        navigationTimer = setTimeout(() => {

            if (currentStage !== 2) return;


            christmasContinue.disabled = false;

            christmasNavigation.classList.add(

                "ready"

            );


            navigationTimer = null;

        }, revealDuration);

    }


    // =========================================
    // STAGE 3
    // THE UNBREAKABLE BOND
    // =========================================


    // =========================================
    // 18. FAN SAKURA BURST
    // =========================================

    function createFanBurst() {

        clearContainer(fanParticles);

        if (reducedMotion.matches) return;


        for (let i = 0; i < 24; i++) {

            const petal =
                document.createElement("span");

            petal.className =
                "fan-burst-petal";


            const angle =
                Math.random() * Math.PI * 2;

            const distance =
                randomNumber(40, 150);


            petal.style.setProperty(

                "--x",

                `${Math.cos(angle) * distance}px`

            );


            petal.style.setProperty(

                "--y",

                `${Math.sin(angle) * distance}px`

            );


            petal.style.setProperty(

                "--size",

                `${randomNumber(7, 16)}px`

            );


            petal.style.setProperty(

                "--duration",

                `${randomNumber(0.8, 1.4)}s`

            );


            petal.style.setProperty(

                "--rotation",

                `${randomNumber(180, 540)}deg`

            );


            petal.addEventListener(

                "animationend",

                () => petal.remove(),

                { once: true }

            );


            fanParticles.appendChild(petal);

        }

    }


    // =========================================
    // 19. AWAKEN THE FOLDING FAN
    // =========================================

    function awakenFan() {

        if (

            currentStage !== 3 ||

            isTransitioning

        ) return;


        clearTimeout(fanAnimationTimer);


        fanPanel.classList.add("awakened");


        if (reducedMotion.matches) return;


        restartAnimation(

            fanPanel,

            "activating"

        );


        createFanBurst();


        fanAnimationTimer = setTimeout(() => {

            fanPanel.classList.remove(

                "activating"

            );

            fanAnimationTimer = null;

        }, 1000);

    }


    // =========================================
    // 20. KATANA ELECTRIC PARTICLES
    // =========================================

    function createKatanaBurst() {

        clearContainer(katanaParticles);

        if (reducedMotion.matches) return;


        for (let i = 0; i < 20; i++) {

            const particle =
                document.createElement("span");

            particle.className =
                "katana-burst-particle";


            const angle =
                Math.random() * Math.PI * 2;

            const distance =
                randomNumber(35, 145);


            particle.style.setProperty(

                "--x",

                `${Math.cos(angle) * distance}px`

            );


            particle.style.setProperty(

                "--y",

                `${Math.sin(angle) * distance}px`

            );


            particle.style.setProperty(

                "--size",

                `${randomNumber(2, 7)}px`

            );


            particle.style.setProperty(

                "--duration",

                `${randomNumber(0.6, 1.2)}s`

            );


            particle.addEventListener(

                "animationend",

                () => particle.remove(),

                { once: true }

            );


            katanaParticles.appendChild(

                particle

            );

        }

    }


    // =========================================
    // 21. AWAKEN THE KATANA
    // =========================================

    function awakenKatana() {

        if (

            currentStage !== 3 ||

            isTransitioning

        ) return;


        clearTimeout(katanaAnimationTimer);


        katanaPanel.classList.add("awakened");


        if (reducedMotion.matches) return;


        restartAnimation(

            katanaPanel,

            "activating"

        );


        createKatanaBurst();


        katanaAnimationTimer = setTimeout(() => {

            katanaPanel.classList.remove(

                "activating"

            );

            katanaAnimationTimer = null;

        }, 1000);

    }


    // =========================================
    // 22. BEGIN SPIRITUAL WEAPON SCREEN
    // =========================================

    function enterStageThree() {

        clearTimeout(fanAnimationTimer);

        clearTimeout(katanaAnimationTimer);


        fanPanel.classList.remove(

            "activating",
            "awakened"

        );


        katanaPanel.classList.remove(

            "activating",
            "awakened"

        );


        clearContainer(fanParticles);

        clearContainer(katanaParticles);


        fanButton.disabled = false;

        katanaButton.disabled = false;


        // Continue is always available.

        weaponsContinue.disabled = false;

    }


    // =========================================
    // STAGE 4
    // SOUL SOCIETY SPECIAL REWARD
    // =========================================


    // =========================================
    // 23. SUBTLE REWARD SAKURA PETALS
    // =========================================

    function createRewardPetals() {

        clearContainer(rewardPetals);

        if (reducedMotion.matches) return;


        for (let i = 0; i < 7; i++) {

            const petal =
                document.createElement("span");

            petal.className =
                "reward-petal";


            // Keep petals near the left edge.

            petal.style.left =
                `${randomNumber(0, 15)}%`;


            petal.style.setProperty(

                "--size",

                `${randomNumber(5, 10)}px`

            );


            petal.style.setProperty(

                "--duration",

                `${randomNumber(12, 20)}s`

            );


            petal.style.setProperty(

                "--delay",

                `${randomNumber(-20, 0)}s`

            );


            petal.style.setProperty(

                "--drift",

                `${randomNumber(-10, 25)}px`

            );


            rewardPetals.appendChild(petal);

        }

    }


    // =========================================
    // 24. SUBTLE REWARD SPIRITUAL PARTICLES
    // =========================================

    function createRewardParticles() {

        clearContainer(rewardParticles);

        if (reducedMotion.matches) return;


        for (let i = 0; i < 8; i++) {

            const particle =
                document.createElement("span");

            particle.className =
                "reward-spirit-particle";


            const purpleSide = i < 4;


            // Keep particles near the edges.

            particle.style.left = purpleSide

                ? `${randomNumber(0, 12)}%`

                : `${randomNumber(88, 100)}%`;


            particle.style.setProperty(

                "--particle-color",

                purpleSide

                    ? "#d99aff"

                    : "#79baff"

            );


            particle.style.setProperty(

                "--size",

                `${randomNumber(2, 4)}px`

            );


            particle.style.setProperty(

                "--duration",

                `${randomNumber(10, 18)}s`

            );


            particle.style.setProperty(

                "--delay",

                `${randomNumber(-18, 0)}s`

            );


            rewardParticles.appendChild(

                particle

            );

        }

    }


    // =========================================
    // 25. BEGIN SPECIAL REWARD REVEAL
    // =========================================

    function enterStageFour() {

        clearNavigationTimer();


        rewardContinue.disabled = true;


        createRewardPetals();

        createRewardParticles();


        const revealDuration =
            reducedMotion.matches ? 0 : 3900;


        navigationTimer = setTimeout(() => {

            if (currentStage !== 4) return;


            rewardContinue.disabled = false;


            navigationTimer = null;

        }, revealDuration);

    }


    // =========================================
    // STAGE 5
    // THE FINAL FAREWELL
    // =========================================


    // =========================================
    // 26. BEGIN FINAL FAREWELL
    // =========================================

    function enterStageFive() {

        clearNavigationTimer();


        // Remove all remaining particles.

        clearContainer(ambientPetals);

        clearContainer(sealParticles);

        clearContainer(christmasPetals);

        clearContainer(christmasParticles);

        clearContainer(fanParticles);

        clearContainer(katanaParticles);

        clearContainer(rewardPetals);

        clearContainer(rewardParticles);


        // The CSS reveal class handles
        // both final image animations.

        // No additional effects.
        // No navigation buttons.
        // No automatic restart.

    }


    // =========================================
    // 27. CLEAN UP PREVIOUS STAGES
    // =========================================

    function cleanUpStage(stage) {

        clearNavigationTimer();


        switch (stage) {


            case 1:

                clearContainer(sealParticles);

                sealLightning.classList.remove(

                    "strike"

                );

                break;


            case 2:

                clearContainer(christmasPetals);

                clearContainer(christmasParticles);

                christmasNavigation.classList.remove(

                    "ready"

                );

                christmasContinue.disabled = true;

                break;


            case 3:

                clearTimeout(fanAnimationTimer);

                clearTimeout(katanaAnimationTimer);

                fanAnimationTimer = null;

                katanaAnimationTimer = null;


                fanPanel.classList.remove(

                    "activating",
                    "awakened"

                );


                katanaPanel.classList.remove(

                    "activating",
                    "awakened"

                );


                clearContainer(fanParticles);

                clearContainer(katanaParticles);

                break;


            case 4:

                clearContainer(rewardPetals);

                clearContainer(rewardParticles);

                rewardContinue.disabled = true;

                break;


            case 5:

                break;

        }

    }


    // =========================================
    // 28. MASTER SCREEN TRANSITION
    // =========================================

    async function transitionToStage(

        nextStage,

        duration = 900

    ) {

        // Prevent multiple transitions.

        if (isTransitioning) return;


        // Only allow the next screen.

        if (nextStage !== currentStage + 1) {

            return;

        }


        if (nextStage < 1 || nextStage > 5) {

            return;

        }


        isTransitioning = true;

        clearNavigationTimer();


        const previousStage = currentStage;

        const previousScreen =
            screens[previousStage - 1];

        const nextScreen =
            screens[nextStage - 1];


        const transitionDuration =
            reducedMotion.matches ? 0 : duration;


        // Disable outgoing buttons.

        previousScreen
            .querySelectorAll("button")
            .forEach(button => {

                button.disabled = true;

            });


        // Fade out the current screen.

        if (transitionDuration > 0) {

            previousScreen.classList.remove(

                "fade-in"

            );


            previousScreen.classList.add(

                "fade-out"

            );


            await wait(transitionDuration);

        }


        // Clean up the previous screen.

        cleanUpStage(previousStage);

        hideScreen(previousScreen);


        // Update the current stage.

        currentStage = nextStage;


        // Set the correct background.

        updateBackground(nextStage);


        // Reveal the next screen.

        showScreen(nextScreen);


        // Activate the correct stage.

        switch (nextStage) {


            case 2:

                enterStageTwo();

                break;


            case 3:

                enterStageThree();

                break;


            case 4:

                enterStageFour();

                break;


            case 5:

                enterStageFive();

                break;

        }


        isTransitioning = false;

    }


    // =========================================
    // 29. EVENT LISTENERS
    // =========================================


    // Stage 1: Open the envelope.

    waxSeal.addEventListener(

        "click",

        openEnvelope

    );


    // Stage 2: Continue to spiritual weapons.

    christmasContinue.addEventListener(

        "click",

        () => {

            if (!christmasContinue.disabled) {

                transitionToStage(3, 900);

            }

        }

    );


    // Stage 3: Awaken the folding fan.

    fanButton.addEventListener(

        "click",

        awakenFan

    );


    // Stage 3: Awaken the katana.

    katanaButton.addEventListener(

        "click",

        awakenKatana

    );


    // Stage 3: Continue to special reward.

    weaponsContinue.addEventListener(

        "click",

        () => {

            if (!weaponsContinue.disabled) {

                transitionToStage(4, 900);

            }

        }

    );


    // Stage 4: Continue to final farewell.

    rewardContinue.addEventListener(

        "click",

        () => {

            if (!rewardContinue.disabled) {

                transitionToStage(5, 1000);

            }

        }

    );


    // =========================================
    // 30. INITIALIZE CHRISTMAS CARD
    // =========================================

    function initializeChristmasCard() {

        currentStage = 1;

        isTransitioning = false;

        isOpening = false;


        clearNavigationTimer();


        screens.forEach(screen => {

            hideScreen(screen);

        });


        envelope.classList.remove(

            "open",
            "releasing"

        );


        waxSeal.classList.remove(

            "breaking"

        );


        waxSeal.style.opacity = "";

        waxSeal.disabled = false;


        instruction.textContent =
            "Touch the seal to unseal your delivery.";


        christmasContinue.disabled = true;

        rewardContinue.disabled = true;


        christmasNavigation.classList.remove(

            "ready"

        );


        updateBackground(1);

        showScreen(screenOne);


        console.log(

            "Aiden's Christmas card is ready."

        );

    }


    // =========================================
    // 31. START THE EXPERIENCE
    // =========================================

    initializeChristmasCard();


});

// =============================================
// END OF MASTER JAVASCRIPT
// =============================================
