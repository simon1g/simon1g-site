import React from 'react';
import { useTranslation } from 'react-i18next';

function PrivacyList({ items }) {
    if (!Array.isArray(items)) return null;
    return (
        <ul>
            {items.map((item, idx) => (
                <li key={idx}>{item}</li>
            ))}
        </ul>
    );
}

function PrivacyTable({ table, renderCell }) {
    if (!table) return null;
    return (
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
                            <td key={cellIdx}>
                                {renderCell ? renderCell(cell, rowIdx, cellIdx) : cell}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

function PrivacySection({ title, content, items, table, children }) {
    return (
        <div className="privacy-section">
            {title && <h2>{title}</h2>}
            {content && <p>{content}</p>}
            <PrivacyList items={items} />
            <PrivacyTable table={table} />
            {children}
        </div>
    );
}

export default function Privacy() {
    const { t, i18n } = useTranslation();
    const privacy = t('privacy', { returnObjects: true });
    const privacyDate = i18n.resolvedLanguage?.startsWith('pl')
        ? __PRIVACY_LAST_UPDATED_PL__
        : __PRIVACY_LAST_UPDATED_EN__;

    return (
        <div className="privacy-container">
            <div className="privacy-content">
                <h1>{privacy.title}</h1>
                <p className="privacy-last-updated">{privacy.lastUpdated}: {privacyDate}</p>

                {/* Section 1 */}
                <PrivacySection title={privacy.section1}>
                    <p>{privacy.section1_text1}</p>
                    <p>{privacy.section1_text2}</p>
                    <p className="privacy-highlight">{privacy.dataController}</p>
                </PrivacySection>

                {/* Section 2 */}
                <PrivacySection title={privacy.section2}>
                    <h3>{privacy.section2_1}</h3>
                    <p>{privacy.section2_1_text}</p>
                    <PrivacyList items={privacy.section2_1_items} />
                    <p>{privacy.section2_1_note}</p>

                    <h3>{privacy.section2_3}</h3>
                    <p>{privacy.section2_3_text}</p>
                    <PrivacyTable table={privacy.table_data?.[0]} />
                    <p>{privacy.section2_3_note}</p>

                    <h3>{privacy.section2_4}</h3>

                    <h4>{privacy.section2_4_1}</h4>
                    <p>{privacy.section2_4_1_intro}</p>
                    <PrivacyList items={privacy.section2_4_1_items} />
                    <p>
                        {privacy.section2_4_1_privacy}{' '}
                        <a href={privacy.section2_4_1_privacy_url} target="_blank" rel="noopener noreferrer">
                            {privacy.section2_4_1_privacy_link}
                        </a>
                    </p>

                    <h4>{privacy.section2_4_2}</h4>
                    <p>{privacy.section2_4_2_text}</p>
                    <p><a href={privacy.section2_4_2_url} target="_blank" rel="noopener noreferrer">{privacy.section2_4_2_link}</a></p>

                    <h4>{privacy.section2_4_3}</h4>
                    <p>{privacy.section2_4_3_text}</p>

                    <h4>{privacy.section2_4_4}</h4>
                    <p>{privacy.section2_4_4_text}</p>
                </PrivacySection>

                {/* Section 3 */}
                <PrivacySection
                    title={privacy.section3}
                    content={privacy.section3_text}
                    items={privacy.section3_items}
                />
                <PrivacySection items={privacy.section3_not_items}>
                    <p><strong>{privacy.section3_important}</strong></p>
                </PrivacySection>

                {/* Section 4 */}
                <PrivacySection title={privacy.section4}>
                    <p><strong>{privacy.section4_intro}</strong></p>
                    <PrivacyList items={privacy.section4_items} />
                    <p>{privacy.section4_note}</p>
                </PrivacySection>

                {/* Section 5 */}
                <PrivacySection title={privacy.section5}>
                    <h3>{privacy.section5_1}</h3>
                    <p>{privacy.section5_1_text}</p>
                    <PrivacyList items={privacy.section5_1_items} />
                    <p><a href={privacy.section5_1_url} target="_blank" rel="noopener noreferrer">{privacy.section5_1_link}</a></p>

                    <h3>{privacy.section5_2}</h3>
                    <p>{privacy.section5_2_text}</p>
                    <PrivacyList items={privacy.section5_2_items} />
                    <p>{privacy.section5_2_note}</p>

                    <h3>{privacy.section5_3}</h3>
                    <p>{privacy.section5_3_text}</p>

                    <h3>{privacy.section5_4}</h3>
                    <p>{privacy.section5_4_text}</p>
                    <PrivacyList items={privacy.section5_4_items} />
                </PrivacySection>

                {/* Section 6 */}
                <PrivacySection title={privacy.section6}>
                    <h3>{privacy.section6_1}</h3>
                    <p>{privacy.section6_1_text}</p>
                    <PrivacyList items={privacy.section6_1_items} />
                    <p>{privacy.section6_1_contact}</p>
                    <p>{privacy.section6_1_complaint}</p>
                    <p>{privacy.section6_1_puodo}</p>

                    <h3>{privacy.section6_2}</h3>
                    <p>{privacy.section6_2_text}</p>
                    <PrivacyList items={privacy.section6_2_items} />
                    <p>{privacy.section6_2_contact}</p>

                    <h3>{privacy.section6_3}</h3>
                    <PrivacyList items={privacy.section6_3_items} />
                </PrivacySection>

                {/* Section 7 */}
                <PrivacySection title={privacy.section7} content={privacy.section7_text} items={privacy.section7_items}>
                    <p>{privacy.section7_note}</p>
                </PrivacySection>

                {/* Section 8 */}
                <PrivacySection title={privacy.section8} content={privacy.section8_text}>
                    <PrivacyTable
                        table={privacy.table_data?.[1]}
                        renderCell={(cell, rowIdx, cellIdx) => (
                            rowIdx === 0 && cellIdx === 1
                                ? <a href={privacy.section5_1_url} target="_blank" rel="noopener noreferrer">{cell}</a>
                                : cell
                        )}
                    />
                </PrivacySection>

                {/* Sections 9-11 */}
                <PrivacySection title={privacy.section9} content={privacy.section9_text} />
                <PrivacySection title={privacy.section10} content={privacy.section10_text} />
                <PrivacySection title={privacy.section11} content={privacy.section11_text} />

                {/* Section 12 */}
                <PrivacySection title={privacy.section12} content={privacy.section12_text}>
                    <p className="privacy-contact"><strong>{privacy.section12_controller}</strong></p>
                    <p className="privacy-contact"><strong>{privacy.section12_email}</strong></p>
                    <p>{privacy.section12_response}</p>
                </PrivacySection>

                {/* Section 13 */}
                <PrivacySection title={privacy.section13}>
                    <h3>{privacy.section13_1}</h3>
                    <p>{privacy.section13_1_text}</p>
                    <PrivacyList items={privacy.section13_1_items} />

                    <h3>{privacy.section13_2}</h3>
                    <p>{privacy.section13_2_text}</p>

                    <h3>{privacy.section13_3}</h3>
                    <p>{privacy.section13_3_text}</p>
                    <PrivacyList items={privacy.section13_3_items} />
                </PrivacySection>

                <footer className="privacy-footer">
                    <p>{privacy.footer_copyright}</p>
                </footer>
            </div>
        </div>
    );
}
