//scroll
document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll(".delay1s, .fade-in, .grayscale");
  
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // 요소가 보이면 애니메이션 실행
          entry.target.classList.add("after");
        } else {
          // 요소가 뷰포트에서 벗어나면 클래스 제거
          entry.target.classList.remove("after");
        }
      });
    });
  
    elements.forEach((el) => observer.observe(el));
  });
  
  //tab
  function openTab(tabName) {
      document.querySelectorAll('.tab, .tabs').forEach(function(el) {
          el.classList.remove('on');
      });
      document.getElementById(tabName).classList.add('on');
      document.querySelector('.tabs[onclick="openTab(\'' + tabName + '\')"]').classList.add('on');
  }
  
  // details 요소들의 토글 이벤트 처리
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('details').forEach(details => {
      details.addEventListener('toggle', (event) => {
        if (details.open) {
          /* the element was toggled open */
        } else {
          /* the element was toggled closed */
        }
      });
    });
  });
  
  
  
// SUPPORT 페이지 탭 전환 함수
function openTab(tabId) {
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('on'));
    document.getElementById(tabId).classList.add('on');
    document.querySelectorAll('.tabs').forEach(t => t.classList.remove('on'));
    event.currentTarget.classList.add('on');
}
  
// 공지사항 데이터 로드 및 생성 함수
function loadNoticeData() {
  const NOTICE_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vS85EcyL7lSb0JdSJLC27E7585fLx4A_jiD79JujCmDjYBiQeG7T3sKk_rJN9_w1ILrnNW8fhnVbtVb/pub?gid=17313075&single=true&output=tsv';
  const container = document.getElementById('Tab1');
  
  // 로딩 표시
  container.innerHTML = '<p>데이터를 불러오는 중입니다...</p>';
  
  Papa.parse(NOTICE_URL, {
    download: true,
    delimiter: '\t',  // TSV 파일은 탭으로 구분
    skipEmptyLines: true,
    header: true,     // 첫 번째 행을 헤더로 사용
    complete: results => {
      // 컨테이너 초기화
      container.innerHTML = '';
      
      // 디버깅을 위해 데이터 출력
      console.log('Notice Data:', results.data);

      // header: true 옵션을 사용하면 results.data가 객체 배열로 반환됩니다
      results.data.forEach((row, index) => {
        // 각 필드의 존재 여부 확인
        const title = row['제목'];
        const content = row['답변'];
        const date = row['날짜'];
        
        // 필수 필드가 없으면 건너뛰기
        if (!title || !content || title.toLowerCase() === 'notice') {
          console.log('Skipping row with missing data:', row);
          return;
        }
        
        // Accordion(details) 아이템 생성
        const details = document.createElement('details');
        details.name = 'notice';
        details.className = 'notice_content';
        
        // 첫 번째 항목만 open 속성 추가
        if (index === 0) {
          details.setAttribute('open', '');
        }
        
        const summary = document.createElement('summary');
        const h3 = document.createElement('h3');
        h3.textContent = title;
        summary.appendChild(h3);
        
        // 날짜 추가
        if (date && date.trim() !== '') {
          const dateSpan = document.createElement('span');
          dateSpan.className = 'date';
          dateSpan.textContent = date;
          summary.appendChild(dateSpan);
        }
        
        const article = document.createElement('article');
        const p = document.createElement('p');
        
        // \\를 <br>로 변환하여 줄바꿈 처리
        const processedContent = content.replace(/\\/g, '<br>');
        p.innerHTML = processedContent;
        
        article.appendChild(p);
        details.appendChild(summary);
        details.appendChild(article);
        container.appendChild(details);
      });
      
      // 공지사항이 없을 경우 안내 메시지 표시
      if (container.children.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #fff; padding: 20px;">등록된 공지사항이 없습니다.</p>';
      }
    },
    error: function(error) {
      console.error('Error loading Notice data:', error);
      container.innerHTML = '<p>데이터를 불러오는데 실패했습니다. 잠시 후 다시 시도해주세요.</p>';
    }
  });
}

// CSV 데이터 로드 및 FAQ 생성 함수
function loadFAQData() {
  const TSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vS85EcyL7lSb0JdSJLC27E7585fLx4A_jiD79JujCmDjYBiQeG7T3sKk_rJN9_w1ILrnNW8fhnVbtVb/pub?gid=480383814&single=true&output=tsv';
  const container = document.getElementById('faq-container');
  
  // 로딩 표시
  container.innerHTML = '<p>데이터를 불러오는 중입니다...</p>';
  
  Papa.parse(TSV_URL, {
    download: true,
    delimiter: '\t',  // TSV 파일은 탭으로 구분
    skipEmptyLines: true,
    header: true,     // 첫 번째 행을 헤더로 사용
    complete: results => {
      // 컨테이너 초기화
      container.innerHTML = '';
      
      // 디버깅을 위해 데이터 출력
      console.log('FAQ Data:', results.data);
      
      let currentCategory = '';
      
      // header: true 옵션을 사용하면 results.data가 객체 배열로 반환됩니다
      results.data.forEach(row => {
        // 각 필드의 존재 여부 확인
        const title = row['제목'];
        const answer = row['답변'];
        const date = row['날짜'];
        
        // 필수 필드가 없으면 건너뛰기
        if (!title || !answer) {
          console.log('Skipping row with missing data:', row);
          return;
        }
        
        // Accordion(details) 아이템 생성
        const details = document.createElement('details');
        details.name = 'faq';
        details.className = 'faq_content';
        
        const summary = document.createElement('summary');
        const qEl = document.createElement('h3');
        qEl.textContent = title;
        summary.appendChild(qEl);
        
        const article = document.createElement('article');
        const p = document.createElement('p');
        
        // \\를 <br>로 변환하여 줄바꿈 처리
        const processedAnswer = answer.replace(/\\/g, '<br>');
        p.innerHTML = processedAnswer;
        
        article.appendChild(p);
        
        details.appendChild(summary);
        details.appendChild(article);
        container.appendChild(details);
      });
      
      // FAQ가 없을 경우 안내 메시지 표시
      if (container.children.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #fff; padding: 20px;">등록된 FAQ가 없습니다.</p>';
      }
    },
    error: function(error) {
      console.error('Error loading FAQ data:', error);
      container.innerHTML = '<p>데이터를 불러오는데 실패했습니다. 잠시 후 다시 시도해주세요.</p>';
    }
  });
}
  
// 페이지 로드 시 FAQ 데이터 로드
loadFAQData();
// 페이지 로드 시 공지사항 데이터 로드
loadNoticeData();