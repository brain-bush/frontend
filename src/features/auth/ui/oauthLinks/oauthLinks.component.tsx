import { YA_OAUTH_URL } from "@/entities/auth";
import { VkSvg, YandexSvg } from "@/shared/assets";
import { Flex } from "antd";
import Link from "next/link";
import styles from "./oauthLinks.module.scss";
import Image from "next/image";

export const OauthLinks = () => {
  return (
    <Flex component="ul" gap="middle" align="center" justify="center">
      <Flex component="li" className={styles.item}>
        <Link href={YA_OAUTH_URL}>
          <Image src={VkSvg} alt="Войти при помощи Вконтакте" />
        </Link>
      </Flex>
      <Flex component="li" className={styles.item}>
        <Link href={YA_OAUTH_URL}>
          <Image src={YandexSvg} alt="Войти при помощи Яндекс" />
        </Link>
      </Flex>
    </Flex>
  );
};
