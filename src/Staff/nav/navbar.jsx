import styles from './styles.module.css';


const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.replace('/login');
}

function Staff() {
    return(
        <div className={styles.container}>
        <nav className={styles.navbar}>

            <a href="/staff">
                <svg className={styles.navLink} width="27" height="27" viewBox="0 0 27 27" fill="none"> 
                    <path d="M13.5 18.5V8.5" stroke="#292D32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M17.2377 13.5H18.5002" stroke="#292D32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M8.5 13.5H13.2625" stroke="#292D32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M13.5 18.5V8.5" stroke="#292D32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M3.5 6C1.9375 8.0875 1 10.6875 1 13.5C1 20.4 6.6 26 13.5 26C20.4 26 26 20.4 26 13.5C26 6.6 20.4 1 13.5 1C11.7125 1 10 1.375 8.4625 2.0625" stroke="#292D32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </a>

            <a href="/staff/posts">
                <svg className={styles.navLink} width="27" height="27" viewBox="0 0 27 27" fill="none">
                    <path d="M12.875 1C19.4375 1 24.75 6.3125 24.75 12.875C24.75 19.4375 19.4375 24.75 12.875 24.75C6.3125 24.75 1 19.4375 1 12.875C1 8.25 3.6375 4.25 7.5 2.2875" stroke="#292D32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M26 26L23.5 23.5" stroke="#292D32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </a>

            <a onClick={handleLogout}>
                <svg className={styles.logout} width="25" height="25" viewBox="0 0 25 25" fill="none">
                    <path d="M19.2326 25H5.76744C2.5814 25 0 22.4041 0 19.2146V10.5889C0 9.00578 0.976744 7.01524 2.23256 6.03743L8.5 1.14838C10.3837 -0.318327 13.3953 -0.38817 15.3488 0.985416L22.5349 6.02579C23.9186 6.99196 25 9.06399 25 10.7519V19.2263C25 22.4041 22.4186 25 19.2326 25ZM9.56977 2.52197L3.30233 7.41102C2.47674 8.0629 1.74419 9.54125 1.74419 10.5889V19.2146C1.74419 21.438 3.54651 23.2539 5.76744 23.2539H19.2326C21.4535 23.2539 23.2558 21.4496 23.2558 19.2263V10.7519C23.2558 9.63438 22.4535 8.08618 21.5349 7.45759L14.3488 2.41721C13.0233 1.48596 10.8372 1.53252 9.56977 2.52197Z" fill="black"/>
                    <path d="M12.5 20.3437C12.0233 20.3437 11.6279 19.948 11.6279 19.4707V15.9785C11.6279 15.5012 12.0233 15.1055 12.5 15.1055C12.9768 15.1055 13.3721 15.5012 13.3721 15.9785V19.4707C13.3721 19.948 12.9768 20.3437 12.5 20.3437Z" fill="black"/>
                </svg>
            </a>
        </nav>
    </div>
    ) 
}

export default Staff;
