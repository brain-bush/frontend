import { Flex } from 'antd';
import { Footer } from '@/widgets/footer';

export default function AboutUsPage() {
  return (
    <Flex vertical>
      <iframe
        src="https://brainbush-landing.lovable.app/"
        title="Landing"
        style={{
          width: '100%',
          height: 'calc(100vh - 102px)',
          border: 'none',
        }}
      />
      <Footer />
    </Flex>
  );
}
