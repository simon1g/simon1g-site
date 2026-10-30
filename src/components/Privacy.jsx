import React from 'react';
import { useTranslation } from 'react-i18next';
import '../styles/privacy.css';

const Privacy = () => {
    const { t, i18n } = useTranslation();
    const privacy = t('privacy', { returnObjects: true });
    const privacyDate = i18n.resolvedLanguage?.startsWith('pl')
        ? __PRIVACY_LAST_UPDATED_PL__
        : __PRIVACY_LAST_UPDATED_EN__;

    const renderSection = (title, content, items = null, table = null) => (
        <div className="privacy-section">
            <h2>{title}</h2>
            {content && <p>{content}</p>}
            {items && (
                <ul>
                    {items.map((item, idx) => (
                        <li key={idx}>{item}</li>
                    ))}
                </ul>
            )}
            {table && (
                <table className="privacy-table">
                    <thead>
                        <tr>
                            {table.headers.map((header, idx) => (
                                <th key={idx}>{header}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {table.rows.map((row, rowIdx) => (
                            <tr key={rowIdx}>
                                {row.map((cell, cellIdx) => (
                                    <td key={cellIdx}>{cell}</td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );

    return (
        <div className="privacy-container">
            <div className="privacy-content">
                <h1>{privacy.title}</h1>
                <p className="privacy-last-updated">{privacy.lastUpdated}: {privacyDate}</p>

                {/* Section 1 */}
                <div className="privacy-section">
                    <h2>{privacy.section1}</h2>
                    <p>{privacy.section1_text1}</p>
                    <p>{privacy.section1_text2}</p>
                    <p className="privacy-highlight">{privacy.dataController}</p>
                </div>

                {/* Section 2 */}
                <div className="privacy-section">
                    <h2>{privacy.section2}</h2>

                    <h3>{privacy.section2_1}</h3>
                    <p>{privacy.section2_1_text}</p>
                    <ul>
                        {Array.isArray(privacy.section2_1_items) &&
                            privacy.section2_1_items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                    </ul>
                    <p>{privacy.section2_1_note}</p>

                    <h3>{privacy.section2_2}</h3>
                    <p>{privacy.section2_2_text}</p>

                    <h3>{privacy.section2_3}</h3>
                    <p>{privacy.section2_3_text}</p>
                    {privacy.table_data && privacy.table_data[0] && (
                        <table className="privacy-table">
                            <thead>
                                <tr>
                                    {privacy.table_data[0].headers.map((header, idx) => (
                                        <th key={idx}>{header}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {privacy.table_data[0].rows.map((row, rowIdx) => (
                                    <tr key={rowIdx}>
                                        {row.map((cell, cellIdx) => (
                                            <td key={cellIdx}>{cell}</td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                    <p>{privacy.section2_3_note}</p>

                    <h3>{privacy.section2_4}</h3>

                    <h4>{privacy.section2_4_1}</h4>
                    <p>{privacy.section2_4_1_intro}</p>
                    <ul>
                        {Array.isArray(privacy.section2_4_1_items) &&
                            privacy.section2_4_1_items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                    </ul>
                    <p>{privacy.section2_4_1_privacy}</p>

                    <h4>{privacy.section2_4_2}</h4>
                    <p>{privacy.section2_4_2_text}</p>
                    <p><a href={privacy.section2_4_2_url} target="_blank" rel="noopener noreferrer">{privacy.section2_4_2_link}</a></p>

                    <h4>{privacy.section2_4_3}</h4>
                    <p>{privacy.section2_4_3_text}</p>

                </div>

                {/* Section 3 */}
                {renderSection(privacy.section3, privacy.section3_text, privacy.section3_items)}

                <div className="privacy-section">
                    <p><strong>{privacy.section3_important}</strong></p>
                    <ul>
                        {Array.isArray(privacy.section3_not_items) &&
                            privacy.section3_not_items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                    </ul>
                </div>

                {/* Section 4 */}
                <div className="privacy-section">
                    <h2>{privacy.section4}</h2>
                    <p><strong>{privacy.section4_intro}</strong></p>
                    <ul>
                        {Array.isArray(privacy.section4_items) &&
                            privacy.section4_items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                    </ul>
                    <p>{privacy.section4_note}</p>
                </div>

                {/* Section 5 */}
                <div className="privacy-section">
                    <h2>{privacy.section5}</h2>

                    <h3>{privacy.section5_1}</h3>
                    <p>{privacy.section5_1_text}</p>
                    <ul>
                        {Array.isArray(privacy.section5_1_items) &&
                            privacy.section5_1_items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                    </ul>
                    <p><a href={privacy.section5_1_url} target="_blank" rel="noopener noreferrer">{privacy.section5_1_link}</a></p>

                    <h3>{privacy.section5_2}</h3>
                    <p>{privacy.section5_2_text}</p>
                    <ul>
                        {Array.isArray(privacy.section5_2_items) &&
                            privacy.section5_2_items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                    </ul>
                    <p>{privacy.section5_2_note}</p>

                    <h3>{privacy.section5_3}</h3>
                    <p>{privacy.section5_3_text}</p>

                    <h3>{privacy.section5_4}</h3>
                    <p>{privacy.section5_4_text}</p>
                    <ul>
                        {Array.isArray(privacy.section5_4_items) &&
                            privacy.section5_4_items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                    </ul>
                </div>

                {/* Section 6 */}
                <div className="privacy-section">
                    <h2>{privacy.section6}</h2>

                    <h3>{privacy.section6_1}</h3>
                    <p>{privacy.section6_1_text}</p>
                    <ul>
                        {Array.isArray(privacy.section6_1_items) &&
                            privacy.section6_1_items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                    </ul>
                    <p>{privacy.section6_1_contact}</p>

                    <h3>{privacy.section6_2}</h3>
                    <p>{privacy.section6_2_text}</p>
                    <ul>
                        {Array.isArray(privacy.section6_2_items) &&
                            privacy.section6_2_items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                    </ul>
                    <p>{privacy.section6_2_contact}</p>

                    <h3>{privacy.section6_3}</h3>
                    <ul>
                        {Array.isArray(privacy.section6_3_items) &&
                            privacy.section6_3_items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                    </ul>
                </div>

                {/* Section 7 */}
                <div className="privacy-section">
                    <h2>{privacy.section7}</h2>
                    <p>{privacy.section7_text}</p>
                    <ul>
                        {Array.isArray(privacy.section7_items) &&
                            privacy.section7_items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                    </ul>
                    <p>{privacy.section7_note}</p>
                </div>

                {/* Section 8 */}
                <div className="privacy-section">
                    <h2>{privacy.section8}</h2>
                    <p>{privacy.section8_text}</p>
                    {privacy.table_data && privacy.table_data[1] && (
                        <table className="privacy-table">
                            <thead>
                                <tr>
                                    {privacy.table_data[1].headers.map((header, idx) => (
                                        <th key={idx}>{header}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {privacy.table_data[1].rows.map((row, rowIdx) => (
                                    <tr key={rowIdx}>
                                        {row.map((cell, cellIdx) => (
                                            <td key={cellIdx}>
                                                {rowIdx === 0 && cellIdx === 1
                                                    ? <a href={privacy.section5_1_url} target="_blank" rel="noopener noreferrer">{cell}</a>
                                                    : cell}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Sections 9-15 */}
                {renderSection(privacy.section9, privacy.section9_text)}
                {renderSection(privacy.section10, privacy.section10_text)}
                {renderSection(privacy.section11, privacy.section11_text)}

                <div className="privacy-section">
                    <h2>{privacy.section12}</h2>
                    <p>{privacy.section12_text}</p>
                    <p className="privacy-contact"><strong>{privacy.section12_controller}</strong></p>
                    <p className="privacy-contact"><strong>{privacy.section12_email}</strong></p>
                    <p>{privacy.section12_response}</p>
                </div>

                <div className="privacy-section">
                    <h2>{privacy.section13}</h2>

                    <h3>{privacy.section13_1}</h3>
                    <p>{privacy.section13_1_text}</p>
                    <ul>
                        {Array.isArray(privacy.section13_1_items) &&
                            privacy.section13_1_items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                    </ul>
                    <p>{privacy.section13_1_complaint}</p>
                    <p>{privacy.section13_1_puodo}</p>

                    <h3>{privacy.section13_2}</h3>
                    <p>{privacy.section13_2_text}</p>

                    <h3>{privacy.section13_3}</h3>
                    <p>{privacy.section13_3_text}</p>
                    <ul>
                        {Array.isArray(privacy.section13_3_items) &&
                            privacy.section13_3_items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                    </ul>
                </div>

                <div className="privacy-section">
                    <h2>{privacy.section14}</h2>
                    <ul>
                        {Array.isArray(privacy.section14_items) &&
                            privacy.section14_items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                    </ul>
                </div>

                <div className="privacy-section">
                    <h2>{privacy.section15}</h2>
                    <p>{privacy.section15_text}</p>
                </div>

                <footer className="privacy-footer">
                    <p>{privacy.footer_copyright}</p>
                </footer>
            </div>
        </div>
    );
};

export default Privacy;
