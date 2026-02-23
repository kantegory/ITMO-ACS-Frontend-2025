


const THEMES = {
    LIGHT: 'light',
    DARK: 'dark'
};


let themeToggleBtn;
let themeIcon;
let themeText;


function initTheme() {
    
    themeToggleBtn = document.getElementById('themeToggle');
    themeIcon = document.getElementById('themeIcon');
    themeText = document.getElementById('themeText');
    
    if (!themeToggleBtn) return;
    
    
    let savedTheme = localStorage.getItem('siteTheme');
    
   
    if (!savedTheme) {
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        savedTheme = systemPrefersDark ? THEMES.DARK : THEMES.LIGHT;
    }
    
    
    setTheme(savedTheme);
    
   
    themeToggleBtn.addEventListener('click', toggleTheme);
    
    
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        
        if (!localStorage.getItem('siteTheme')) {
            setTheme(e.matches ? THEMES.DARK : THEMES.LIGHT);
        }
    });
}


function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || THEMES.LIGHT;
    const newTheme = currentTheme === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT;
    
    setTheme(newTheme);
    

    localStorage.setItem('siteTheme', newTheme);
}


function setTheme(theme) {
    if (theme === THEMES.DARK) {
        document.documentElement.setAttribute('data-theme', THEMES.DARK);
        updateThemeButton(THEMES.DARK);
    } else {
        document.documentElement.removeAttribute('data-theme');
        updateThemeButton(THEMES.LIGHT);
    }
}


function updateThemeButton(theme) {
    if (!themeToggleBtn || !themeIcon || !themeText) return;
    
    if (theme === THEMES.DARK) {
        
        const useElement = themeIcon.querySelector('use');
        if (useElement) {
            useElement.setAttribute('href', 'images/sprite.svg#icon-moon');
        }
        themeText.textContent = 'Тёмная';
        themeToggleBtn.setAttribute('aria-label', 'Переключить на светлую тему');
    } else {
        const useElement = themeIcon.querySelector('use');
        if (useElement) {
            useElement.setAttribute('href', 'images/sprite.svg#icon-sun');
        }
        themeText.textContent = 'Светлая';
        themeToggleBtn.setAttribute('aria-label', 'Переключить на тёмную тему');
    }
}


document.addEventListener('DOMContentLoaded', initTheme);