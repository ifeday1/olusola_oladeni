import React from "react";

// Two-tone section heading with optional intro and an action on the right.
const SectionHead = ({ title, accent, intro, children, className = "mb-10 md:mb-14" }) => (
	<div className={`flex flex-col md:flex-row md:items-end justify-between gap-6 ${className}`}>
		<div>
			<h2 className="display display-lg">
				{title} {accent && <span className="text-leaf">{accent}</span>}
			</h2>
			{intro && <p className="body-lg mt-3 max-w-xl text-muted">{intro}</p>}
		</div>
		{children && <div className="shrink-0">{children}</div>}
	</div>
);

export default SectionHead;
