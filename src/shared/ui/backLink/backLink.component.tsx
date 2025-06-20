import type { BackLinkProps } from "./backLink.types";
import { IconText } from "../../ui";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { BackLinkConfigProvider } from "./backLink.providers";
import Link from "next/link";
import styles from "./backLink.module.scss";

export const BackLink = ({ label, ...props }: BackLinkProps) => {
  return (
    <BackLinkConfigProvider>
      <Link {...props}>
        <IconText
          icon={<ArrowLeftOutlined />}
          text={label}
          className={styles.iconText}
        />
      </Link>
    </BackLinkConfigProvider>
  );
};
