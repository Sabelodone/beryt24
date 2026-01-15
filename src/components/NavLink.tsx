import { NavLink as RouterNavLink, useResolvedPath, useMatch } from "react-router-dom";
import { forwardRef, useState, useEffect } from "react";
import { motion, useAnimationControls, type Variants } from "framer-motion";
import { cn } from "../lib/utils";
import type { NavLinkProps } from "react-router-dom";

interface EnhancedNavLinkProps extends Omit<NavLinkProps, "className" | "children"> {
  className?: string;
  activeClassName?: string;
  pendingClassName?: string;
  children?: React.ReactNode;
  showUnderline?: boolean;
  icon?: React.ReactNode;
  description?: string;
  badge?: string | number;
  onClick?: () => void;
}

const NavLink = forwardRef<HTMLAnchorElement, EnhancedNavLinkProps>(
  ({ 
    className, 
    activeClassName, 
    pendingClassName, 
    to, 
    children, 
    showUnderline = true,
    icon,
    description,
    badge,
    onClick,
    ...props 
  }, ref) => {
    const resolved = useResolvedPath(to);
    const match = useMatch({ path: resolved.pathname, end: true });
    const [isHovered, setIsHovered] = useState(false);
    const [isTapped, setIsTapped] = useState(false);
    const controls = useAnimationControls();
    const underlineControls = useAnimationControls();

    const isActive = !!match;

    // Handle active state animations
    useEffect(() => {
      if (isActive) {
        controls.start("active");
        underlineControls.start("active");
      } else {
        controls.start("inactive");
        underlineControls.start("inactive");
      }
    }, [isActive, controls, underlineControls]);

    // Animation variants with proper typing
    const containerVariants: Variants = {
      inactive: { 
        scale: 1,
        y: 0
      },
      active: { 
        scale: 1.02,
        y: -1,
        transition: { 
          type: "spring" as const, 
          stiffness: 400, 
          damping: 25 
        }
      },
      hover: { 
        scale: 1.05,
        y: -2,
        transition: { 
          type: "spring" as const, 
          stiffness: 300, 
          damping: 15 
        }
      },
      tap: { 
        scale: 0.98,
        transition: { duration: 0.1 }
      }
    };

    const underlineVariants: Variants = {
      inactive: { 
        scaleX: 0,
        opacity: 0,
        width: "0%"
      },
      active: { 
        scaleX: 1,
        opacity: 1,
        width: "100%",
        transition: { 
          type: "spring" as const, 
          stiffness: 300, 
          damping: 20 
        }
      },
      hover: { 
        scaleX: 1,
        opacity: 1,
        width: "100%",
        transition: { 
          type: "spring" as const, 
          stiffness: 400, 
          damping: 25 
        }
      }
    };

    const iconVariants: Variants = {
      inactive: { 
        scale: 1,
        rotate: 0,
        x: 0
      },
      active: { 
        scale: 1.2,
        rotate: 5,
        x: 2,
        transition: { 
          type: "spring" as const, 
          stiffness: 500, 
          damping: 15 
        }
      },
      hover: { 
        scale: 1.15,
        rotate: [0, -5, 5, 0],
        x: 1,
        transition: { 
          scale: { type: "spring" as const, stiffness: 400, damping: 10 },
          rotate: { duration: 0.5 }
        }
      }
    };

    const descriptionVariants: Variants = {
      inactive: { 
        opacity: 0,
        height: 0,
        marginTop: 0
      },
      active: { 
        opacity: 1,
        height: "auto",
        marginTop: 4,
        transition: { 
          opacity: { duration: 0.3 },
          height: { duration: 0.2 }
        }
      },
      hover: { 
        opacity: 1,
        height: "auto",
        marginTop: 4,
        transition: { 
          opacity: { duration: 0.2 },
          height: { duration: 0.15 }
        }
      }
    };

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (onClick) {
        e.preventDefault();
        onClick();
      }
    };

    return (
      <RouterNavLink
        ref={ref}
        to={to}
        className={({ isActive, isPending }) =>
          cn(
            "relative group inline-flex items-center gap-3 px-5 py-3.5 text-sm font-medium transition-all duration-300 rounded-xl overflow-hidden will-change-transform",
            isActive 
              ? cn(
                  "text-foreground font-semibold bg-gradient-to-r from-white/10 to-transparent",
                  activeClassName
                )
              : cn(
                  "text-muted-foreground hover:text-foreground",
                  "hover:bg-gradient-to-r hover:from-white/5 hover:to-transparent"
                ),
            isPending && cn("opacity-50 cursor-not-allowed", pendingClassName),
            className
          )
        }
        onMouseEnter={() => {
          setIsHovered(true);
          controls.start("hover");
          underlineControls.start("hover");
        }}
        onMouseLeave={() => {
          setIsHovered(false);
          if (!isActive) {
            controls.start("inactive");
            underlineControls.start("inactive");
          }
        }}
        onMouseDown={() => setIsTapped(true)}
        onMouseUp={() => setIsTapped(false)}
        onTouchStart={() => setIsTapped(true)}
        onTouchEnd={() => setIsTapped(false)}
        onClick={handleClick}
        {...props}
      >
        {/* Animated Background Layer */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-gold/5 via-gold/2 to-transparent -z-10"
          variants={containerVariants}
          initial="inactive"
          animate={controls}
          custom={isTapped ? "tap" : isHovered ? "hover" : isActive ? "active" : "inactive"}
        />

        {/* Floating Particle Effect on Hover */}
        {isHovered && (
          <motion.div
            className="absolute inset-0 -z-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-gold rounded-full opacity-50" />
            <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-gold-light rounded-full opacity-30" />
          </motion.div>
        )}

        {/* Icon with Enhanced Animation */}
        {icon && (
          <motion.span
            variants={iconVariants}
            animate={controls}
            className="text-gold-light"
          >
            {icon}
          </motion.span>
        )}

        {/* Main Content */}
        <div className="flex flex-col items-start flex-1 min-w-0">
          <div className="flex items-center gap-2 w-full">
            <span className="relative z-10 uppercase tracking-[0.12em] font-sans font-semibold truncate">
              {children}
            </span>
            
            {/* Badge */}
            {badge && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="px-2 py-0.5 text-xs font-semibold bg-gradient-to-r from-gold to-gold-dark text-white rounded-full"
              >
                {badge}
              </motion.span>
            )}
          </div>
          
          {/* Description with Smooth Animation */}
          {description && (
            <motion.span
              variants={descriptionVariants}
              animate={controls}
              className="text-xs text-muted-foreground overflow-hidden text-left"
            >
              {description}
            </motion.span>
          )}
        </div>

        {/* Enhanced Active/Hover Underline */}
        {showUnderline && (
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold-light via-gold to-gold-dark rounded-t-full"
            variants={underlineVariants}
            initial="inactive"
            animate={underlineControls}
          />
        )}

        {/* Hover Shimmer Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -z-5"
          initial={{ x: "-100%" }}
          animate={{ x: isHovered ? "100%" : "-100%" }}
          transition={{ duration: 0.6 }}
        />

        {/* Active Pulse Effect */}
        {isActive && (
          <motion.div
            className="absolute inset-0 border border-gold/20 rounded-xl -z-5"
            animate={{
              scale: [1, 1.02, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        )}
      </RouterNavLink>
    );
  }
);

NavLink.displayName = "NavLink";

export { NavLink };