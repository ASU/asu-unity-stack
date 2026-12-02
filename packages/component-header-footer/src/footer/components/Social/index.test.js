// @ts-check
import { render, cleanup, within } from "@testing-library/react";
import React from "react";

import { Social } from ".";

import { social } from "../../../../__mocks__/data/props-mock";

const renderSocial = props => {
  return render(<Social {...{ ...props }} />);
};

describe("#Social", () => {
  /** @type {import("@testing-library/react").RenderResult} */
  let component;

  beforeEach(() => {
    component = renderSocial(social);
  });
  afterAll(cleanup);

  it("should define component", () => {
    expect(component).toBeDefined();
  });

  it("renders Twitter as the last social link", () => {
    const nav = component.getByRole("navigation", { name: "Social Media" });
    const links = within(nav).getAllByRole("link");

    expect(links[links.length - 1]).toBe(component.getByTestId("twitter"));
  });

  const cases = [
    [`Twitter`, `twitter`],
    [`Instagram`, `instagram`],
    [`LinkedIn`, `linkedin`],
    [`TikTok`, `tiktok`],
    [`Youtube`, `youtube`],
    [`Facebook`, `facebook`],
    [`Threads`, `threads`],
    [`Reddit`, `reddit`],
  ];

  test.each(cases)(
    "should %p element be defined and be an anchor",
    (_, testId) => {
      const element = component.queryByTestId(testId);
      expect(element).toBeInTheDocument();
      expect(element).not.toBeNull();
      expect(element?.nodeName.toLowerCase()).toBe("a");
    }
  );
});
