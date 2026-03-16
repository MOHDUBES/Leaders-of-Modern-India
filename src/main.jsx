import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.jsx';
import './index.css';

const container = document.getElementById('root');
if (container) {
    const root = createRoot(container);
    root.render(
        <StrictMode>
            <BrowserRouter>
                <HelmetProvider>
                    <ThemeProvider>
                        <App />
                    </ThemeProvider>
                </HelmetProvider>
            </BrowserRouter>
        </StrictMode>
    );
}
