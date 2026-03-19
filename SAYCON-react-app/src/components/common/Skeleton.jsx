// Base Skeleton component with dual animation (shimmer + pulse)
const Skeleton = ({ 
  width, 
  height, 
  borderRadius = "4px",
  variant = "default" 
}) => {
  const animationStyle = variant === "pulse" ? "skeleton-pulse 2s infinite" : "skeleton-shimmer 1.8s infinite";
  
  return (
    <div
      style={{
        width: width || "100%",
        height: height || "20px",
        background: "linear-gradient(90deg, rgba(39,44,58,0.5) 0%, rgba(26,30,41,0.8) 50%, rgba(39,44,58,0.5) 100%)",
        backgroundSize: "200% 100%",
        animation: animationStyle,
        borderRadius,
      }}
    />
  );
};

// Skeleton for avatar/profile images
const SkeletonAvatar = ({ size = "40px" }) => (
  <Skeleton width={size} height={size} borderRadius="50%" />
);

// Skeleton for heading text
const SkeletonHeading = ({ level = 1, width = "60%" }) => {
  const heights = { 1: "32px", 2: "28px", 3: "24px" };
  return <Skeleton width={width} height={heights[level]} borderRadius="6px" />;
};

// Enhanced Card skeleton with heading and content
const SkeletonCard = ({ isWide = false, withImage = false }) => (
  <div style={{
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  }}>
    {withImage && (
      <Skeleton width="100%" height="180px" borderRadius="8px" variant="pulse" />
    )}
    <Skeleton width="70%" height="20px" borderRadius="4px" />
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <Skeleton width="100%" height="14px" borderRadius="3px" />
      <Skeleton width="95%" height="14px" borderRadius="3px" />
      <Skeleton width="85%" height="14px" borderRadius="3px" />
    </div>
    {isWide && (
      <>
        <Skeleton width="100%" height="14px" borderRadius="3px" />
        <Skeleton width="40%" height="12px" borderRadius="3px" variant="pulse" />
      </>
    )}
    <div style={{ 
      marginTop: "8px", 
      display: "flex", 
      gap: "8px",
      justifyContent: "space-between"
    }}>
      <Skeleton width="30%" height="16px" borderRadius="4px" />
      <Skeleton width="25%" height="16px" borderRadius="4px" />
    </div>
  </div>
);

// Grid of skeleton cards
const SkeletonGrid = ({ count = 4, isWide = false, withImage = false }) => (
  <div style={{
    display: "grid",
    gridTemplateColumns: isWide ? "1fr" : "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "16px",
    width: "100%",
  }}>
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} isWide={isWide} withImage={withImage} />
    ))}
  </div>
);

// Skeleton for text content
const SkeletonText = ({ lines = 3, width = "100%" }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
    {Array.from({ length: lines }).map((_, i) => {
      const isLastLine = i === lines - 1;
      const lineWidth = isLastLine ? (typeof width === "string" ? width : "60%") : width;
      return (
        <Skeleton 
          key={i} 
          width={lineWidth} 
          height="14px" 
          borderRadius="3px"
          variant={isLastLine ? "pulse" : "default"}
        />
      );
    })}
  </div>
);

// Skeleton for buttons
const SkeletonButton = ({ width = "100%", height = "40px" }) => (
  <Skeleton width={width} height={height} borderRadius="6px" variant="pulse" />
);

// Skeleton for table/list rows
const SkeletonTableRow = ({ columns = 3 }) => (
  <div style={{
    display: "grid",
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
    gap: "16px",
    padding: "16px 0",
    borderBottom: "1px solid var(--border)",
    alignItems: "center",
  }}>
    {Array.from({ length: columns }).map((_, i) => (
      <Skeleton 
        key={i} 
        width="80%" 
        height="16px" 
        borderRadius="4px"
        variant={i % 2 === 0 ? "default" : "pulse"}
      />
    ))}
  </div>
);

// Skeleton for dashboard stat card
const SkeletonStatCard = () => (
  <div style={{
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  }}>
    <Skeleton width="40%" height="32px" borderRadius="4px" variant="pulse" />
    <Skeleton width="60%" height="13px" borderRadius="3px" />
  </div>
);

// Skeleton for chart/graph area
const SkeletonChart = ({ height = "300px" }) => (
  <div style={{
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  }}>
    <Skeleton width="50%" height="20px" borderRadius="4px" />
    <Skeleton width="100%" height={height} borderRadius="8px" variant="pulse" />
  </div>
);

// Skeleton for list item with avatar
const SkeletonListItem = () => (
  <div style={{
    display: "flex",
    gap: "16px",
    padding: "16px 0",
    borderBottom: "1px solid var(--border)",
    alignItems: "flex-start",
  }}>
    <SkeletonAvatar size="44px" />
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
      <Skeleton width="40%" height="16px" borderRadius="4px" />
      <Skeleton width="70%" height="13px" borderRadius="3px" />
      <Skeleton width="50%" height="12px" borderRadius="3px" variant="pulse" />
    </div>
  </div>
);

// Skeleton for form input
const SkeletonInput = ({ width = "100%", height = "40px" }) => (
  <Skeleton width={width} height={height} borderRadius="6px" variant="pulse" />
);

// Skeleton for modal/dialog
const SkeletonModal = () => (
  <div style={{
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 200,
  }}>
    <div style={{
      background: "var(--surface)",
      borderRadius: "var(--radius)",
      padding: "36px",
      width: "90%",
      maxWidth: "500px",
      border: "1px solid var(--border)",
      display: "flex",
      flexDirection: "column",
      gap: "20px",
    }}>
      <Skeleton width="50%" height="24px" borderRadius="4px" />
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <Skeleton width="100%" height="40px" borderRadius="6px" />
        <Skeleton width="100%" height="40px" borderRadius="6px" />
      </div>
      <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
        <Skeleton width="100px" height="40px" borderRadius="6px" />
        <Skeleton width="100px" height="40px" borderRadius="6px" variant="pulse" />
      </div>
    </div>
  </div>
);

// Responsive skeleton with styles for animations
const SkeletonStyles = () => (
  <style>{`
    @keyframes skeleton-shimmer {
      0% {
        background-position: -200% 0;
      }
      100% {
        background-position: calc(200% + 200px) 0;
      }
    }

    @keyframes skeleton-pulse {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: 0.6;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      div[style*="skeleton-shimmer"],
      div[style*="skeleton-pulse"] {
        animation: none !important;
        opacity: 0.8;
      }
    }
  `}</style>
);

export {
  Skeleton,
  SkeletonCard,
  SkeletonGrid,
  SkeletonText,
  SkeletonButton,
  SkeletonAvatar,
  SkeletonHeading,
  SkeletonTableRow,
  SkeletonStatCard,
  SkeletonChart,
  SkeletonListItem,
  SkeletonInput,
  SkeletonModal,
  SkeletonStyles,
};