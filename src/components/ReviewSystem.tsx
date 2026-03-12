import { useState } from 'react';

export default function ReviewSystem() {
    const [showForm, setShowForm] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, this would call an Astro Action or API
        setIsSubmitted(true);
        setTimeout(() => setShowForm(false), 3000);
    };

    return (
        <div className="mt-12 bg-white rounded-3xl border border-slate-100 shadow-sm p-8 md:p-12 overflow-hidden relative">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                    <h2 className="text-2xl font-black text-slate-900 mb-2">User Experience & Reviews</h2>
                    <p className="text-slate-500 text-sm">Join 1,250+ users who have shared their experience.</p>
                </div>
                {!showForm && !isSubmitted && (
                    <button
                        onClick={() => setShowForm(true)}
                        className="btn btn-primary rounded-xl px-8 shadow-lg shadow-cyan-200"
                    >
                        Write a Review
                    </button>
                )}
            </div>

            {showForm && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <form onSubmit={handleSubmit} className="space-y-6 bg-slate-50 p-6 md:p-10 rounded-2xl border border-slate-200">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-black text-slate-700 uppercase tracking-wider">Rating</label>
                                <div className="rating rating-md">
                                    <input type="radio" name="rating-2" className="mask mask-star-2 bg-amber-400" />
                                    <input type="radio" name="rating-2" className="mask mask-star-2 bg-amber-400" />
                                    <input type="radio" name="rating-2" className="mask mask-star-2 bg-amber-400" />
                                    <input type="radio" name="rating-2" className="mask mask-star-2 bg-amber-400" defaultChecked />
                                    <input type="radio" name="rating-2" className="mask mask-star-2 bg-amber-400" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-black text-slate-700 uppercase tracking-wider">Experience Level</label>
                                <select className="select select-bordered select-sm w-full rounded-lg bg-white">
                                    <option>Beginner</option>
                                    <option>Intermediate</option>
                                    <option>Advanced / Expert</option>
                                </select>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-700 uppercase tracking-wider">Your Review</label>
                            <textarea
                                className="textarea textarea-bordered w-full h-32 rounded-xl bg-white focus:ring-2 focus:ring-cyan-500"
                                placeholder="Share your experience... (e.g., Application process, redemption value, tax reporting)"
                            ></textarea>
                        </div>
                        <div className="flex items-center justify-end gap-4">
                            <button type="button" onClick={() => setShowForm(false)} className="btn btn-ghost btn-sm">Cancel</button>
                            <button type="submit" className="btn btn-primary btn-sm rounded-lg px-6">Submit Review</button>
                        </div>
                    </form>
                </div>
            )}

            {isSubmitted && (
                <div className="flex flex-col items-center justify-center py-12 animate-in zoom-in duration-500">
                    <div className="w-16 h-16 bg-cyan-100 text-cyan-600 rounded-full flex items-center justify-center text-3xl mb-4">✓</div>
                    <h3 className="text-xl font-black text-slate-900 mb-2">Review Submitted!</h3>
                    <p className="text-slate-500">Your feedback is being verified by our meta-data engine.</p>
                </div>
            )}

            {/* Mock Reviews List */}
            <div className="space-y-8 mt-12">
                <div className="flex gap-6 pb-8 border-b border-slate-50">
                    <div className="w-12 h-12 shrink-0 bg-slate-100 rounded-full overflow-hidden flex items-center justify-center font-bold text-slate-400">ZC</div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-3">
                            <span className="font-bold text-slate-900">Zhuo C.</span>
                            <span className="px-2 py-0.5 bg-green-50 text-green-600 text-[9px] font-black uppercase rounded border border-green-100 flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M2.166 4.9L9.03 17.159a1.656 1.656 0 002.939 0L18.83 4.9A1.656 1.656 0 0017.363 2.5H3.637A1.656 1.656 0 002.166 4.9zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                                </svg>
                                Verified User
                            </span>
                        </div>
                        <p className="text-sm text-slate-600 italic">"Excellent card for NRA students. The approval was straightforward and the Hyatt transfer ratio is the best in the market."</p>
                        <div className="text-[10px] text-slate-400 font-medium">March 1, 2026 • Travel Rewards</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
