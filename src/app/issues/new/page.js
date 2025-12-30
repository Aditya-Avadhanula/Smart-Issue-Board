"use client";
import { useState, useEffect } from "react";
import { collection, addDoc, serverTimestamp, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function NewIssue() {
    const { user } = useAuth();
    const router = useRouter();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        priority: "Medium",
        status: "Open",
        assignedTo: ""
    });

    const [similarIssues, setSimilarIssues] = useState([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    // Simple Debounce for similarity check
    useEffect(() => {
        const checkSimilarity = async () => {
            if (!formData.title || formData.title.length < 3) {
                setSimilarIssues([]);
                return;
            }

            setLoading(true);
            try {
                // Fetch all issues to check similarity client-side (Simplified for assignment)
                // In production, use Algolia or a dedicated search index.
                const querySnapshot = await getDocs(collection(db, "issues"));
                const matches = [];

                const newTitleWords = formData.title.toLowerCase().split(/\s+/);

                querySnapshot.forEach((doc) => {
                    const issue = doc.data();
                    const issueTitleWords = issue.title.toLowerCase().split(/\s+/);

                    // Check for matching keywords (simple intersection)
                    const commonWords = newTitleWords.filter(word => issueTitleWords.includes(word));

                    // If 2 or more meaningful words match (filtering out tiny words could be added)
                    if (commonWords.length >= 2 || issue.title.toLowerCase().includes(formData.title.toLowerCase())) {
                        matches.push({ id: doc.id, ...issue });
                    }
                });

                setSimilarIssues(matches.slice(0, 3)); // Limit to 3
            } catch (error) {
                console.error("Error checking similarity:", error);
            } finally {
                setLoading(false);
            }
        };

        const timer = setTimeout(checkSimilarity, 800);
        return () => clearTimeout(timer);
    }, [formData.title]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            await addDoc(collection(db, "issues"), {
                ...formData,
                createdBy: user.email,
                createdAt: serverTimestamp(),
            });
            router.push("/");
        } catch (error) {
            console.error("Error creating issue:", error);
            alert("Failed to create issue");
            setSubmitting(false);
        }
    };

    return (
        <main style={{ minHeight: '100vh', paddingBottom: '4rem' }}>
            <Navbar />
            <div className="container" style={{ maxWidth: '800px' }}>
                <div style={{ marginBottom: '2rem' }}>
                    <Link href="/" className="btn btn-ghost" style={{ paddingLeft: 0 }}>&larr; Back to Dashboard</Link>
                    <h1 style={{ marginTop: '1rem', fontSize: '2rem' }}>Create New Issue</h1>
                </div>

                <div className="card">
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                        {/* Title Field with Similarity Check */}
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Title</label>
                            <input
                                type="text"
                                className="input"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                placeholder="e.g. Bug in login page"
                                required
                            />

                            {/* Similar Issues Warning */}
                            {loading && <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Checking for similar issues...</p>}

                            {similarIssues.length > 0 && (
                                <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: 'var(--radius)', border: '1px solid rgba(245, 158, 11, 0.3)' }}>
                                    <p style={{ color: 'var(--warning-color)', fontWeight: 600, marginBottom: '0.5rem' }}>
                                        ⚠️ Potential Duplicates Found:
                                    </p>
                                    <ul style={{ listStyle: 'none', padding: 0 }}>
                                        {similarIssues.map(issue => (
                                            <li key={issue.id} style={{ fontSize: '0.9rem', marginBottom: '0.25rem' }}>• {issue.title} ({issue.status})</li>
                                        ))}
                                    </ul>
                                    <p style={{ fontSize: '0.85rem', marginTop: '0.5rem', color: 'var(--text-secondary)' }}>
                                        Please check if your issue already exists. You can proceed if this is different.
                                    </p>
                                </div>
                            )}
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Description</label>
                            <textarea
                                className="textarea"
                                rows="5"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                placeholder="Describe the issue..."
                                required
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Priority</label>
                                <select
                                    className="select"
                                    value={formData.priority}
                                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                                >
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Initial Status</label>
                                <select
                                    className="select"
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                >
                                    <option value="Open">Open</option>
                                    <option value="In Progress">In Progress</option>
                                    {/* Done is usually not an initial status, but allowed by schema */}
                                    <option value="Done">Done</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Assigned To</label>
                            <input
                                type="text"
                                className="input"
                                value={formData.assignedTo}
                                onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                                placeholder="Assignee name or email"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ marginTop: '1rem' }}
                            disabled={submitting}
                        >
                            {submitting ? "Creating..." : "Create Issue"}
                        </button>
                    </form>
                </div>
            </div>
        </main>
    );
}
