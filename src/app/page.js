"use client";
import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Navbar from "@/components/Navbar";
import IssueCard from "@/components/IssueCard";

export default function Dashboard() {
    const [issues, setIssues] = useState([]);
    const [filterStatus, setFilterStatus] = useState("All");
    const [filterPriority, setFilterPriority] = useState("All");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Real-time listener for issues
        const q = query(collection(db, "issues"), orderBy("createdAt", "desc"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const issuesData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
            }));
            setIssues(issuesData);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const filteredIssues = issues.filter(issue => {
        const matchStatus = filterStatus === "All" || issue.status === filterStatus;
        const matchPriority = filterPriority === "All" || issue.priority === filterPriority;
        return matchStatus && matchPriority;
    });

    return (
        <main style={{ minHeight: '100vh', paddingBottom: '4rem' }}>
            <Navbar />

            <div className="container">
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Issue Board</h1>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <select
                            className="select"
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            style={{ width: '150px' }}
                        >
                            <option value="All">All Status</option>
                            <option value="Open">Open</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Done">Done</option>
                        </select>

                        <select
                            className="select"
                            value={filterPriority}
                            onChange={(e) => setFilterPriority(e.target.value)}
                            style={{ width: '150px' }}
                        >
                            <option value="All">All Priorities</option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                    </div>
                </header>

                {loading ? (
                    <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-secondary)' }}>Loading issues...</div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                        {filteredIssues.length > 0 ? (
                            filteredIssues.map(issue => (
                                <IssueCard key={issue.id} issue={issue} />
                            ))
                        ) : (
                            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem', background: 'var(--surface-color)', borderRadius: 'var(--radius)', border: '1px solid var(--border-color)' }}>
                                <p style={{ color: 'var(--text-secondary)' }}>No issues found matching your filters.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </main>
    );
}
