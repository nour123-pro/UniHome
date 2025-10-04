import { height } from '@mui/system';
import React from 'react';


const CardBar = () => {
    const courses = [3, 7, 5, 9, 12];
    const maxCourses = Math.max(...courses, 1);

    return (
        <div style={styles.card}>
            <h2 style={styles.title}>Courses Taken</h2>
            <div style={styles.barContainer}>
                {courses.map((count, index) => (
                    <div
                        key={index}
                        style={{
                            ...styles.bar,
                            height: `${(count / maxCourses) * 100}%`,
                            background: `linear-gradient(135deg, var(--purple-dark), var(--purple-lighter))`,
                        }}
                    >
                        <span style={styles.count}>{count}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

const styles = {
    card: {
        width: '300px',
        
        padding: '20px',
        backgroundColor: 'var(--gray-darkest)',
        borderRadius: '15px',
        color: 'var(--white)',
        fontFamily: 'var(--font2)',
    },
    title: {
        marginBottom: '15px',
        fontSize: '20px',
        textAlign: 'center',
        color: 'var(--purple-lighter)',
        fontFamily: 'var(--font1)',
    },
    barContainer: {
        display: 'flex',
        alignItems: 'flex-end',
        gap: '10px',
        height: '200px',
        borderBottom: '2px solid var(--gray-darker)',
        padding: '10px 0',
    },
    bar: {
        flex: 1,
        borderRadius: '8px 8px 0 0',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-end',
        color: 'var(--white)',
        transition: '0.3s',
    },
    count: {
        fontSize: '12px',
        marginBottom: '5px',
    },
};

export default CardBar;
