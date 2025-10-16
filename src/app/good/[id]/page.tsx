import { createReviewAction } from "@/actions/create-review-action";
import styles from "@/app/good/[id]/page.module.css";
import CateList from "@/components/CateList";
import ReviewForm from "@/components/ReviewForm";
import { GoodDataType } from "@/types/types";
import Image from "next/image";

// SEO
export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/products/${id}`
    );
    const good: GoodDataType = await res.json();
    const { title, description, image } = good;
    return {
      title: `상품 ${title} 상세 페이지`,
      description: `상품 설명 - ${description}`,
      openGraph: {
        title: `상품 ${title} 상세 페이지`,
        description: `상품 설명 - ${description}`,
        images: [{ url: image }],
      },
    };
  } catch (error) {
    console.log(error);
  }
};

// 제품 상세 정보 출력 컴포넌트 :  components 에 별도로 추출하길 권장
interface GoodDetailProps {
  id: string;
}
async function GoodDetail({ id }: GoodDetailProps) {
  // fetch 를 이용한 자료 출력
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/products/${id}`,
    {
      next: { tags: [`good-${id}`] },
    }
  );

  const good: GoodDataType = await response.json();
  const { title, image, category, description, rating } = good;

  return (
    <div className={styles.container}>
      <div className={styles.title}>{title}</div>
      <div
        className={styles.image}
        style={{ backgroundImage: `url(${image})` }}
      >
        <Image src={image} alt={title} width={245} height={350} />
      </div>
      <div className={styles.category}>{category}</div>
      <div className={styles.rating}>
        Rating: {rating.rate} | {rating.count}
      </div>
      <div className={styles.description}>{description}</div>
    </div>
  );
}

// 입력폼 components 추출
// function ReviewForm() {

//   return (
//     <section>
//       <form action={createReviewAction}>
//         <input
//           required
//           name="title"
//           placeholder="제품명"
//           defaultValue={"test product"}
//         />
//         <input required name="price" placeholder="가격" defaultValue={"13.5"} />
//         <input
//           required
//           name="description"
//           placeholder="제품설명"
//           defaultValue={"product description"}
//         />
//         <input
//           required
//           name="image"
//           placeholder="제품이미지"
//           defaultValue={"https://i.pravatar.cc"}
//         />
//         <input
//           required
//           name="category"
//           placeholder="제품카테고리"
//           defaultValue={"jually"}
//         />
//         <button>작성하기</button>
//       </form>
//     </section>
//   );
// }

interface PageProps {
  params: Promise<{ id: string }>;
}

async function Page({ params }: PageProps) {
  const { id } = await params;

  return (
    <div className={styles.container}>
      <GoodDetail id={id} />
      <ReviewForm />
      <CateList id={id} />
    </div>
  );
}

export default Page;
