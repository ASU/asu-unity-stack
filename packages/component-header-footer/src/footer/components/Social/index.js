// @ts-check
import { trackGAEvent } from "@asu/shared";
import {
  faFacebookSquare,
  faInstagramSquare,
  faLinkedin,
  faSquareReddit,
  faSquareThreads,
  faSquareXTwitter,
  faTiktok,
  faYoutubeSquare,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PropTypes, { shape } from "prop-types";
import React, { useEffect, useRef } from "react";

import endorsedLogo from "../../../../public/assets/images/endorsedLogo.png";

const DEFAULT_GA_EVENT = {
  type: "external link",
  section: "primary footer",
};

/**
 * @typedef {import("../../core/models/types").Social} SocialProps
 */

/**
 * @param {{ social: SocialProps }} props
 * @returns {JSX.Element}
 */

const Social = ({
  social: {
    logoUrl,
    unitLogo = endorsedLogo,
    mediaLinks = {
      twitter: "",
      instagram: "",
      linkedIn: "",
      tiktok: "",
      youtube: "",
      facebook: "",
      threads: "",
      reddit: "",
    },
  },
}) => {
  const navRef = useRef(null);

  useEffect(() => {
    const updateFirstInRow = () => {
      if (!navRef.current) return;

      const links = navRef.current.querySelectorAll(".nav-link");
      let previousTop = -1;

      links.forEach(link => {
        const rect = link.getBoundingClientRect();
        const currentTop = rect.top;

        // Remove class from all links first
        link.classList.remove("first-in-row");

        // If this link is on a different row (different top position), mark it
        if (previousTop !== currentTop && previousTop !== -1) {
          link.classList.add("first-in-row");
        } else if (previousTop === -1) {
          // First link is always first in its row
          link.classList.add("first-in-row");
        }

        previousTop = currentTop;
      });
    };

    updateFirstInRow();
    window.addEventListener("resize", updateFirstInRow);

    return () => {
      window.removeEventListener("resize", updateFirstInRow);
    };
  }, []);

  return (
    <div className="wrapper" id="wrapper-endorsed-footer" data-testid="social">
      <div className="container" id="endorsed-footer">
        <div className="row">
          <div className="col-md" id="endorsed-logo">
            <a
              href={logoUrl}
              onFocus={() =>
                trackGAEvent({
                  ...DEFAULT_GA_EVENT,
                  type: "internal link",
                  text: "asu logo",
                })
              }
            >
              <img
                src={unitLogo}
                alt="ASU University Technology Office Arizona State University."
              />
            </a>
          </div>

          {mediaLinks && (
            <div className="col-md" id="social-media">
              <nav className="nav" aria-label="Social Media" ref={navRef}>
                {mediaLinks.instagram && (
                  <a
                    className="nav-link"
                    href={mediaLinks.instagram}
                    data-testid="instagram"
                    onFocus={() =>
                      trackGAEvent({
                        ...DEFAULT_GA_EVENT,
                        text: "instagram icon",
                      })
                    }
                  >
                    <FontAwesomeIcon
                      title="Instagram Social Media Icon"
                      icon={faInstagramSquare}
                      className="social-icon"
                    />
                  </a>
                )}
                {mediaLinks.linkedIn && (
                  <a
                    className="nav-link"
                    href={mediaLinks.linkedIn}
                    data-testid="linkedin"
                    onFocus={() =>
                      trackGAEvent({
                        ...DEFAULT_GA_EVENT,
                        text: "linkedin icon",
                      })
                    }
                  >
                    <FontAwesomeIcon
                      title="LinkedIn Social Media Icon"
                      icon={faLinkedin}
                      className="social-icon"
                    />
                  </a>
                )}
                {mediaLinks.tiktok && (
                  <a
                    className="nav-link"
                    href={mediaLinks.tiktok}
                    data-testid="tiktok"
                    onFocus={() =>
                      trackGAEvent({
                        ...DEFAULT_GA_EVENT,
                        text: "tiktok icon",
                      })
                    }
                  >
                    <FontAwesomeIcon
                      title="TikTok Social Media Icon"
                      icon={faTiktok}
                      className="social-icon"
                    />
                  </a>
                )}
                {mediaLinks.youtube && (
                  <a
                    className="nav-link"
                    href={mediaLinks.youtube}
                    data-testid="youtube"
                    onFocus={() =>
                      trackGAEvent({
                        ...DEFAULT_GA_EVENT,
                        text: "youtube icon",
                      })
                    }
                  >
                    <FontAwesomeIcon
                      title="YouTube Social Media Icon"
                      icon={faYoutubeSquare}
                      className="social-icon"
                    />
                  </a>
                )}
                {mediaLinks.facebook && (
                  <a
                    className="nav-link"
                    href={mediaLinks.facebook}
                    data-testid="facebook"
                    onFocus={() =>
                      trackGAEvent({
                        ...DEFAULT_GA_EVENT,
                        text: "facebook icon",
                      })
                    }
                  >
                    <FontAwesomeIcon
                      title="Facebook Social Media Icon"
                      icon={faFacebookSquare}
                      className="social-icon"
                    />
                  </a>
                )}
                {mediaLinks.threads && (
                  <a
                    className="nav-link"
                    href={mediaLinks.threads}
                    data-testid="threads"
                    onFocus={() =>
                      trackGAEvent({
                        ...DEFAULT_GA_EVENT,
                        text: "threads icon",
                      })
                    }
                  >
                    <FontAwesomeIcon
                      title="Threads Social Media Icon"
                      icon={faSquareThreads}
                      className="social-icon"
                    />
                  </a>
                )}
                {mediaLinks.reddit && (
                  <a
                    className="nav-link"
                    href={mediaLinks.reddit}
                    data-testid="reddit"
                    onFocus={() =>
                      trackGAEvent({
                        ...DEFAULT_GA_EVENT,
                        text: "reddit icon",
                      })
                    }
                  >
                    <FontAwesomeIcon
                      title="Reddit Social Media Icon"
                      icon={faSquareReddit}
                      className="social-icon"
                    />
                  </a>
                )}
                {mediaLinks.twitter && (
                  <a
                    className="nav-link"
                    href={mediaLinks.twitter}
                    data-testid="twitter"
                    onFocus={() =>
                      trackGAEvent({
                        ...DEFAULT_GA_EVENT,
                        text: "twitter icon",
                      })
                    }
                  >
                    <FontAwesomeIcon
                      title="Twitter Social Media Icon"
                      icon={faSquareXTwitter}
                      className="social-icon"
                    />
                  </a>
                )}
              </nav>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

Social.propTypes = {
  social: shape({
    unitLogo: PropTypes.string,
    mediaLinks: shape({
      twitter: PropTypes.string,
      instagram: PropTypes.string,
      linkedIn: PropTypes.string,
      tiktok: PropTypes.string,
      youtube: PropTypes.string,
      facebook: PropTypes.string,
      threads: PropTypes.string,
      reddit: PropTypes.string,
    }),
  }),
};

export { Social };
