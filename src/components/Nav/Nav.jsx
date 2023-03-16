import styles from './styles.module.css';

const Nav = () => {
    const handleLogout = () => {
        localStorage.removeItem('token');
        window.location.reload();
    }

    return (
        <div className={styles.main_container}>
            <nav className={styles.navbar}>
                <h1> KaijoCo. </h1>
                <button className={styles.white_btn} onClick={handleLogout}></button>
            </nav>
        </div>
    )
}

export default Nav;