"use client";
import { useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function IssueCard({ issue }) {
    // Local state for optimistic update or error handling
    const [status, setStatus] = useState(issue.status);

    const handleStatusChange = async (newStatus) => {
        // 1. Status Rule Enforcement
        if (issue.status === "Open" && newStatus === "Done") {
            alert("⚠️ Status Rule: You cannot move an issue directly from 'Open' to 'Done'.\n\nPlease move it to 'In Progress' first.");
            return; // Do not update
        }

        // 2. Optimistic Update (optional, but good for UI)
        const oldStatus = status;
        setStatus(newStatus);

        try {
            const issueRef = doc(db, "issues", issue.id);
            await updateDoc(issueRef, { status: newStatus });
            // Reload or inform parent? - If realtime listener is used in parent, it updates automatically.
        } catch (error) {
            console.error("Error updating status:", error);
            setStatus(oldStatus); // Revert on error
            alert("Failed to update status. Please try again.");
        }
    };

    const priorityColor = {
        High: "badge-priority-high",
        Medium: "badge-priority-medium",
        Low: "badge-priority-low",
    }[issue.priority] || "badge-priority-low";

    const statusColor = {
        Open: "badge-open",
        "In Progress": "badge-inprogress",
        Done: "badge-done",
    }[status] || "badge-open";

    return (
        <div className="card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>{issue.title}</h3>
                <span className={`badge ${priorityColor}`}>{issue.priority}</span>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', flex: 1 }}>
                {issue.description}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Assigned to:</span>
                    <span>{issue.assignedTo}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className={`badge ${statusColor}`}>{status}</span>

                    <select
                        value={status}
                        onChange={(e) => handleStatusChange(e.target.value)}
                        className="select"
                        style={{ width: 'auto', padding: '4px 8px', fontSize: '0.85rem' }}
                    >
                        <option value="Open">Open</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Done">Done</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
